import type { ProfileConfigInfo } from '../../config/types';

import { CONFIG_NAME, CONFIG_PATH, DEFAULT_CONFIG, STORAGE } from '@constants';
import { HaExtened, SidebarConfig } from '@types';

import { HomeAssistantConfigProvider } from '../../config/providers/ha-config-provider';
import { HomeAssistantProfileProvider } from '../../config/providers/ha-profile-provider';
import { resolvePreferredConfigSource } from '../../config/source';
import { parseSidebarYamlConfig } from '../../config/validation';
import {
  getConfigSource,
  getStorage,
  getStorageConfig,
  removeStorage,
  setConfigSource,
  setStorage,
} from '../storage-utils';
import {
  _changeStorageConfig,
  hasBlockingConfigErrors,
  hasDuplicateAssignments,
  INVALID_CONFIG,
  isItemsValid,
  tryCorrectConfig,
  validateConfig,
} from './validators';

const randomId = (): string => Math.random().toString(16).slice(2);

export interface ConfigLoadStatus {
  errors: string[];
  source?: string;
  stale: boolean;
}

let lastConfigLoadStatus: ConfigLoadStatus = { errors: [], stale: false };

export const getLastConfigLoadStatus = (): ConfigLoadStatus => ({ ...lastConfigLoadStatus });

export const fetchFileConfig = async (): Promise<SidebarConfig | undefined> => {
  const errorNotFound = `${CONFIG_NAME} not found. Make sure you have a valid ${CONFIG_NAME}.yaml file in your www folder.`;
  const randomUrl = `${CONFIG_PATH}?hash=${randomId()}`;
  try {
    const response = await fetch(randomUrl, { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const parsed = parseSidebarYamlConfig(await response.text());
    if (!parsed.valid) throw new Error(parsed.errors.join(' '));
    return parsed.config;
  } catch (e) {
    console.error(`${errorNotFound}`, e);
    return undefined;
  }
};

export const fetchConfig = async (
  hass: HaExtened['hass'],
  profileInfo?: ProfileConfigInfo
): Promise<SidebarConfig | undefined> => {
  const source = await resolvePreferredConfigSource(hass, getConfigSource(), profileInfo);
  lastConfigLoadStatus = { errors: [], source, stale: false };
  setConfigSource(source);
  let config =
    source === 'home_assistant_profile'
      ? await fetchHaProfileConfig(hass)
      : source === 'home_assistant_config'
        ? await fetchHaConfig(hass)
        : source === 'static_yaml'
          ? await fetchFileConfig()
          : getStorageConfig();
  // Rejected server documents must never replace a last-good cache, even
  // when the fallback is the default config on a device's first load.
  if (config === DEFAULT_CONFIG && lastConfigLoadStatus.stale) return config;
  if (!config && source === 'static_yaml') return DEFAULT_CONFIG;
  if (config) {
    config = { ...config };
    // console.log('Added with init config defaults', config);
    const validation = await isItemsValid(config, hass, true);
    const isValid = typeof validation === 'boolean' ? validation : validation.valid;
    const hasBlockingErrors = typeof validation === 'object' && hasBlockingConfigErrors(validation as INVALID_CONFIG);

    if (source === 'home_assistant_config' || source === 'home_assistant_profile') {
      if (hasBlockingErrors) {
        const cachedConfig = getHaConfigCache(source, hass.user?.id);
        if (cachedConfig) {
          console.warn(`${CONFIG_NAME}: duplicate panel assignments found. Using the last successful cache.`);
          lastConfigLoadStatus = {
            errors: ['Duplicate panel assignments were found in the current server configuration.'],
            source,
            stale: true,
          };
          return cachedConfig;
        }
        console.warn(`${CONFIG_NAME}: duplicate panel assignments found. Using the default configuration.`);
        lastConfigLoadStatus = {
          errors: ['Duplicate panel assignments were found and no last-good cache is available.'],
          source,
          stale: true,
        };
        return DEFAULT_CONFIG;
      }

      if (!isValid) {
        console.warn(
          `${CONFIG_NAME}: some panels differ for this user; the Home Assistant configuration is still being used.`
        );
      }
      const effectiveConfig = validateConfig(config, []);
      setStorage(getHaConfigCacheKey(source, hass.user?.id), effectiveConfig);
      return effectiveConfig;
    }

    if (!isValid && source === 'browser_storage') {
      console.log('Config is not valid. Trying to correct it.');
      // Try to correct the config
      config = await tryCorrectConfig(config, hass);
      setStorage(STORAGE.UI_CONFIG, config);
      return config;
    } else if (!isValid && source === 'static_yaml') {
      config = DEFAULT_CONFIG;
      return config;
    } else {
      config = validateConfig(config);
      _changeStorageConfig(config);
    }
  }
  if (!config) {
    console.log('No config found..');
    return undefined;
  }
  return config;
};

export const fetchHaProfileConfig = async (hass: HaExtened['hass']): Promise<SidebarConfig | undefined> => {
  const result = await new HomeAssistantProfileProvider(hass).read();
  if (result.valid && result.config) {
    if (result.revision) setStorage(STORAGE.HA_CONFIG_REVISION, result.revision);
    if (result.last_modified != null) {
      setStorage(STORAGE.HA_CONFIG_LAST_MODIFIED, result.last_modified);
    }
    return result.config;
  }

  console.warn(`${CONFIG_NAME}: failed to load Home Assistant user profile.`, result.errors);
  return recoverServerConfig('home_assistant_profile', hass.user?.id, result);
};

export const fetchHaConfig = async (hass: HaExtened['hass']): Promise<SidebarConfig | undefined> => {
  const provider = new HomeAssistantConfigProvider(hass);
  const result = await provider.read();
  if (result.valid && result.config) {
    if (result.last_modified != null) {
      setStorage(STORAGE.HA_CONFIG_LAST_MODIFIED, result.last_modified);
    }
    return result.config;
  }

  console.warn(`${CONFIG_NAME}: failed to load Home Assistant config-folder config.`, result.errors);
  return recoverServerConfig('home_assistant_config', hass.user?.id, result);
};

const recoverServerConfig = (
  source: 'home_assistant_config' | 'home_assistant_profile',
  userId: string | undefined,
  result: { config?: SidebarConfig; errors: string[] }
): SidebarConfig | undefined => {
  const cached = getHaConfigCache(source, userId);
  if (!cached && !(result.config && hasDuplicateAssignments(result.config))) return undefined;
  lastConfigLoadStatus = { errors: result.errors, source, stale: true };
  return cached ?? DEFAULT_CONFIG;
};

export const getHaConfigCacheKey = (
  source: 'home_assistant_config' | 'home_assistant_profile',
  userId?: string
): string =>
  `${STORAGE.HA_CONFIG_CACHE}:${source}:${source === 'home_assistant_profile' ? userId || 'unknown' : 'shared'}`;

export const getHaConfigCache = (
  source: 'home_assistant_config' | 'home_assistant_profile',
  userId?: string
): SidebarConfig | undefined => {
  const cacheKey = getHaConfigCacheKey(source, userId);
  const cachedConfig = getStorage(cacheKey);
  if (cachedConfig) {
    try {
      return JSON.parse(cachedConfig);
    } catch {
      return undefined;
    }
  }

  // Versions before source-specific caches stored one last-good HA config.
  // Promote it into the active source once so upgrades retain their fallback.
  const legacyConfig = getStorage(STORAGE.HA_CONFIG_CACHE);
  if (!legacyConfig) return undefined;
  try {
    const parsed = JSON.parse(legacyConfig) as SidebarConfig;
    setStorage(cacheKey, parsed);
    removeStorage(STORAGE.HA_CONFIG_CACHE);
    return parsed;
  } catch {
    return undefined;
  }
};
