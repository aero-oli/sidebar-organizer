import assert from 'node:assert/strict';
import test from 'node:test';
import { hasDuplicateAssignments } from '../../src/utilities/configs/validators';
import { loadClassMethod } from './helpers/source-method';
const path = 'src/components/sidebar-dialog.ts';
const deferred = () => {
  let resolve!: (value: any) => void;
  const promise = new Promise<any>((done) => {
    resolve = done;
  });
  return { promise, resolve };
};
const context = () => ({
  _connected: true,
  _profileLoadGeneration: 0,
  _configSource: 'home_assistant_config',
  _sidebarConfig: { header_title: 'Original' },
  _selectedProfile: 'shared',
  _session: { destroy() {} },
  _sessionIdentity: 'same-revision',
  _resetLoadedSession: loadClassMethod(path, '_resetLoadedSession'),
  _refreshHaConfigInfo: async () => {},
  hass: { user: { id: 'admin' } },
});
const reload = (read: () => Promise<any>) =>
  loadClassMethod(path, '_reloadHomeAssistantConfig', {
    HomeAssistantConfigProvider: class {
      read = read;
    },
    hasDuplicateAssignments,
    setStorage() {},
    getHaConfigCacheKey: () => 'cache',
    STORAGE: {},
    showToast() {},
    ALERT_MSG: {},
  });
test('late shared reload cannot replace another selected profile', async () => {
  const gate = deferred();
  const state: any = context();
  const pending = reload(() => gate.promise).call(state, false);
  state._configSource = 'home_assistant_profile';
  state._selectedProfile = 'alice';
  state._sidebarConfig = { header_title: 'Personal' };
  gate.resolve({ valid: true, config: { header_title: 'Shared' }, revision: 'r1' });
  await pending;
  assert.deepEqual(state._sidebarConfig, { header_title: 'Personal' });
});
test('same-revision reload replaces the previous editing session', async () => {
  const state: any = context();
  let destroyed = false;
  state._session = {
    destroy() {
      destroyed = true;
    },
  };
  await reload(async () => ({
    valid: true,
    config: { header_title: 'Published' },
    rawYaml: 'header_title: Published\n',
    revision: 'r1',
  })).call(state, false);
  assert.equal(destroyed, true);
  assert.equal(state._session, undefined);
  assert.equal(state._sessionIdentity, undefined);
  assert.equal(state._sidebarConfig.header_title, 'Published');
});
test('newer shared reload wins when responses arrive out of order', async () => {
  const gate = deferred();
  const state: any = context();
  const old = reload(() => gate.promise).call(state, false);
  await reload(async () => ({ valid: true, config: { header_title: 'New' }, revision: 'r2' })).call(state, false);
  gate.resolve({ valid: true, config: { header_title: 'Old' }, revision: 'r1' });
  await old;
  assert.equal(state._sidebarConfig.header_title, 'New');
});

test('a repaired YAML draft clears the original duplicate assignment blocker', () => {
  const state: any = {
    _configSource: 'home_assistant_config',
    _invalidConfig: { repeatedItems: ['energy'] },
    _session: { yamlValid: true, config: { custom_groups: { Main: ['energy'] } }, setRawYaml() {} },
  };
  const change = loadClassMethod(path, '_yamlChanged', { isHomeAssistantConfigSource: () => true });
  change.call(state, { stopPropagation() {}, detail: { yaml: 'custom_groups:\n  Main: [energy]\n' } });
  assert.equal(state._invalidConfig, undefined);
  assert.deepEqual(state._sidebarConfig, state._session.config);
});
test('a repaired visual draft clears the original duplicate assignment blocker', () => {
  const state: any = {
    _configSource: 'home_assistant_config',
    _invalidConfig: { repeatedItems: ['energy'] },
    _session: { yamlValid: true, rawYaml: '', setConfig() {} },
  };
  const change = loadClassMethod(path, '_sidebarConfigChanged', { isHomeAssistantConfigSource: () => true });
  change.call(state, { stopPropagation() {}, detail: { config: { custom_groups: { Main: ['energy'] } } } });
  assert.equal(state._invalidConfig, undefined);
});
for (const ownProfile of [false, true]) {
  test(`restoring ${ownProfile ? 'personal' : 'shared'} config refreshes the initiating runtime`, async () => {
    let runs = 0;
    const state: any = {
      _configSource: ownProfile ? 'home_assistant_profile' : 'home_assistant_config',
      _selectedProfile: 'admin',
      _profileInfo: { profile_exists: true },
      _haConfigInfo: {},
      hass: { user: { id: 'admin' } },
      _withSaveLock: async (action: () => any) => action(),
      _reloadHomeAssistantProfile: async () => {},
      _reloadHomeAssistantConfig: async () => {},
    };
    const provider = class {
      async restore() {
        return {};
      }
    };
    const restore = loadClassMethod(path, '_restorePreviousVersion', {
      HomeAssistantConfigProvider: provider,
      HomeAssistantProfileProvider: provider,
      showConfirmDialog: async () => true,
      showToast() {},
      window: {
        SidebarOrganizer: {
          async run() {
            runs++;
          },
        },
      },
    });
    await restore.call(state);
    assert.equal(runs, 1);
  });
}

for (const [source, exists, profileExists, expected] of [
  ['browser_storage', false, false, 'No automatic backup'],
  ['home_assistant_config', false, false, 'No previous version'],
  ['home_assistant_profile', true, false, 'No previous version'],
  ['home_assistant_config', true, false, 'Current version backed up'],
] as const) {
  test(`review backup description for ${source}, exists=${exists}, personal=${profileExists}`, () => {
    const render = loadClassMethod(path, '_renderReview', {
      getDuplicatePanelLabels: () => new Map(),
      nothing: '',
      html: (strings: TemplateStringsArray, ...values: any[]) =>
        strings.reduce((text, part, index) => text + part + (values[index] ?? ''), ''),
      isHomeAssistantConfigSource: (value: string) => value.startsWith('home_assistant'),
    });
    const state = {
      _configSource: source,
      _haConfigInfo: { exists },
      canWriteCurrentSource: true,
      _profileInfo: { exists, profile_exists: profileExists },
      _session: { changes: () => [], issues: [], yamlValid: true, dirty: false },
      _renderStage: (_title: string, _description: string, content: string) => content,
      _renderProblems: () => '',
      _activeTargetName: () => 'Sidebar',
      _targetAudience: () => '',
    };
    assert.match(render.call(state), new RegExp(expected));
  });
}

test('backend duplicate errors retain editable assignments during initial shared load', async () => {
  const config = { custom_groups: { A: ['energy'], B: ['energy'] } };
  const state: any = {
    ...context(),
    _haConfigInfo: { available: true },
    _mainDialog: {},
    _updateSidebarItems() {
      this._configLoaded = true;
    },
    _startHaConfigSubscription() {},
    _applyHomeAssistantPanelValidation(value: any) {
      this._invalidConfig = value;
    },
  };
  const load = loadClassMethod(path, '_validateHaConfig', {
    HomeAssistantConfigProvider: class {
      async read() {
        return { valid: false, config, rawYaml: 'custom_groups: {}', revision: 'r1' };
      }
    },
    hasDuplicateAssignments,
    isItemsValid: async () => ({ repeatedItems: ['energy'] }),
    getStorageStringArray: () => [],
    getHiddenPanels: () => [],
    STORAGE: {},
  });
  await load.call(state);
  assert.deepEqual(state._sidebarConfig, config);
  assert.equal(state._configLoaded, true);
  assert.deepEqual(state._invalidConfig.repeatedItems, ['energy']);
});

test('reloading duplicate assignments preserves the last-good cache', async () => {
  const state: any = context();
  let writes = 0;
  const config = { custom_groups: { A: ['energy'], B: ['energy'] } };
  const load = loadClassMethod(path, '_reloadHomeAssistantConfig', {
    HomeAssistantConfigProvider: class {
      async read() {
        return { valid: false, config, revision: 'bad', errors: ['duplicate'] };
      }
    },
    hasDuplicateAssignments,
    setStorage() {
      writes++;
    },
    getHaConfigCacheKey: () => 'cache',
    STORAGE: {},
  });
  state._invalidConfig = { repeatedItems: ['old'] };
  await load.call(state, false);
  assert.equal(writes, 0);
  assert.equal(state._invalidConfig, undefined);
  assert.deepEqual(state._sidebarConfig, config);
});
