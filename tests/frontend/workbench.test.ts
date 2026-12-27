import assert from 'node:assert/strict';
import test from 'node:test';

import type { ConfigSource } from '../../src/config';
import { EditorDraftStorage } from '../../src/components/editor/workbench/draft-storage';
import { EditorSessionController } from '../../src/components/editor/workbench/editor-session-controller';
import { WORKBENCH_NAV_ROUTES } from '../../src/components/editor/workbench/types';
import { validateStructuredConfig } from '../../src/components/editor/workbench/validation';
import {
  collectNotificationSettings,
  updateNotificationSetting,
} from '../../src/components/editor/workbench/notification-settings';
import { YamlConfigDocument } from '../../src/components/editor/workbench/yaml-config-document';

class MemoryStorage implements Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> {
  public values = new Map<string, string>();
  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }
  removeItem(key: string): void {
    this.values.delete(key);
  }
}

const makeSession = (
  storage: EditorDraftStorage,
  overrides: Partial<{
    userId: string;
    source: ConfigSource;
    target: string;
    revision: string;
    rawYaml: string;
  }> = {}
) =>
  new EditorSessionController({
    userId: overrides.userId || 'user-a',
    source: overrides.source || 'home_assistant_profile',
    target: overrides.target || 'profile-a',
    baselineRevision: overrides.revision || 'rev-1',
    rawYaml: overrides.rawYaml || 'header_title: Home\ncustom_groups:\n  Main:\n    - lovelace\n',
    config: { header_title: 'Home', custom_groups: { Main: ['lovelace'] } },
    draftStorage: storage,
    draftDebounceMs: 0,
  });

test('visual patches preserve comments, unknown keys, and untouched ordering', () => {
  const source = `# file heading\nunknown_plugin_key: keep-me\nheader_title: Home # title comment\ncustom_groups:\n  Main: # group comment\n    - lovelace\n`;
  const document = YamlConfigDocument.parse(source);
  document.patchConfig({
    unknown_plugin_key: 'keep-me',
    header_title: 'House',
    custom_groups: { Main: ['lovelace'] },
    accordion_mode: true,
  } as never);
  const result = document.toString();
  assert.match(result, /# file heading/);
  assert.match(result, /unknown_plugin_key: keep-me/);
  assert.match(result, /header_title: House # title comment/);
  assert.match(result, /Main:\n\s+# group comment/);
  assert.ok(result.indexOf('header_title') < result.indexOf('accordion_mode'));
});

test('explicit formatting is stable, valid, and uses two-space indentation', () => {
  const document = YamlConfigDocument.parse('custom_groups:\n    Main:\n       - lovelace # keep\n');
  const first = document.format();
  const second = YamlConfigDocument.parse(first).format();
  assert.equal(first, second);
  assert.match(first, /  Main:\n    - lovelace # keep/);
  assert.equal(YamlConfigDocument.parse(first).valid, true);
});

test('syntax issues expose line and column while retaining last valid config', () => {
  const storage = new EditorDraftStorage(new MemoryStorage());
  const session = makeSession(storage);
  session.setRawYaml('header_title: Home\ncustom_groups: [broken\n');
  assert.equal(session.yamlValid, false);
  assert.equal(session.config.header_title, 'Home');
  assert.equal(session.rawYaml.includes('[broken'), true);
  assert.equal(session.issues[0].route, 'yaml');
  assert.ok(session.issues[0].line);
  assert.ok(session.issues[0].column);
});

test('duplicate assignments are structured, positioned, and routed to Layout', () => {
  const storage = new EditorDraftStorage(new MemoryStorage());
  const session = makeSession(storage, {
    rawYaml: 'custom_groups:\n  Main:\n    - lovelace\nbottom_items:\n  - lovelace\n',
  });
  const issue = session.issues.find(({ code }) => code === 'config.duplicate_assignment');
  assert.equal(issue?.route, 'organize');
  assert.deepEqual(issue?.path, ['bottom_items', 0]);
  assert.equal(issue?.line, 5);
  assert.ok(issue?.column);
});

test('the visual workspace keeps two primary sections', () => {
  assert.deepEqual(WORKBENCH_NAV_ROUTES, ['organize', 'appearance']);
});

test('item-specific validation issues open the Items stage', () => {
  const issues = validateStructuredConfig({ new_items: [{ title: '', icon: 'mdi:link' }] });
  assert.equal(issues[0]?.route, 'items');
});

test('notification badges have one editor while preserving their config shape', () => {
  const config = {
    notification: { energy: '{{ states("sensor.energy") }}' },
    new_items: [{ title: 'Weather link', icon: 'mdi:weather-cloudy', notification: '{{ 2 }}' }],
  };
  assert.deepEqual(collectNotificationSettings(config), {
    energy: '{{ states("sensor.energy") }}',
    'Weather link': '{{ 2 }}',
  });

  const changedCustomItem = updateNotificationSetting(config, 'Weather link', '{{ 3 }}');
  assert.equal(changedCustomItem.new_items?.[0].notification, '{{ 3 }}');
  assert.deepEqual(changedCustomItem.notification, config.notification);

  const changedSystemPanel = updateNotificationSetting(config, 'energy', undefined);
  assert.equal(changedSystemPanel.notification?.energy, undefined);
  assert.equal(changedSystemPanel.new_items?.[0].notification, '{{ 2 }}');
});

test('drafts are isolated by user, source, and target', async () => {
  const memory = new MemoryStorage();
  const drafts = new EditorDraftStorage(memory);
  const session = makeSession(drafts);
  session.setRawYaml('header_title: Changed\n');
  await new Promise((resolve) => setTimeout(resolve, 5));
  assert.equal(drafts.read('user-a', 'home_assistant_profile', 'profile-a')?.rawYaml, 'header_title: Changed\n');
  assert.equal(drafts.read('user-b', 'home_assistant_profile', 'profile-a'), undefined);
  assert.equal(drafts.read('user-a', 'home_assistant_config', 'profile-a'), undefined);
  assert.equal(drafts.read('user-a', 'home_assistant_profile', 'profile-b'), undefined);
});

test('matching drafts resume and stale revisions enter recovery', () => {
  const memory = new MemoryStorage();
  const drafts = new EditorDraftStorage(memory);
  drafts.write({
    version: 1,
    userId: 'user-a',
    source: 'home_assistant_profile',
    target: 'profile-a',
    rawYaml: 'header_title: Draft\n',
    baselineRevision: 'rev-1',
    activeRoute: 'yaml',
    timestamp: 1,
  });
  const matching = makeSession(drafts, { revision: 'rev-1' });
  assert.equal(matching.draftState().state, 'matching');
  const stale = makeSession(drafts, { revision: 'rev-2' });
  assert.equal(stale.draftState().state, 'stale');
});

test('successful apply clears a draft while failed work remains recoverable', async () => {
  const memory = new MemoryStorage();
  const drafts = new EditorDraftStorage(memory);
  const session = makeSession(drafts);
  session.setRawYaml('header_title: Draft\n');
  await new Promise((resolve) => setTimeout(resolve, 5));
  assert.equal(session.draftState().state, 'matching');
  session.markApplied('header_title: Draft\n', { header_title: 'Draft' }, 'rev-2');
  assert.equal(drafts.read('user-a', 'home_assistant_profile', 'profile-a'), undefined);

  session.setRawYaml('header_title: [invalid\n');
  session.destroy();
  assert.equal(drafts.read('user-a', 'home_assistant_profile', 'profile-a')?.rawYaml, 'header_title: [invalid\n');
});

test('visual group reorders persist in YAML and remain publishable for browser storage', async () => {
  const { isConfigDraftDirty } = await import('../../src/config/fingerprint');
  const before = { custom_groups: { First: ['energy'], Second: ['map'] }, bottom_groups: { A: [], B: [] } };
  const after = { custom_groups: { Second: ['map'], First: ['energy'] }, bottom_groups: { B: [], A: [] } };
  const document = YamlConfigDocument.parse(
    'custom_groups:\n  First: [energy] # keep first\n  Second: [map]\nbottom_groups:\n  A: []\n  B: []\n'
  );
  document.patchConfig(after);
  assert.deepEqual(Object.keys(document.toConfig()!.custom_groups!), ['Second', 'First']);
  assert.deepEqual(Object.keys(document.toConfig()!.bottom_groups!), ['B', 'A']);
  assert.match(document.toString(), /# keep first/);
  assert.equal(isConfigDraftDirty(before, after, '', '', false), true);
  const renamed = { ...after, custom_groups: { Renamed: ['map'], First: ['energy'] } };
  document.patchConfig(renamed);
  assert.deepEqual(Object.keys(YamlConfigDocument.parse(document.toString()).toConfig()!.custom_groups!), [
    'Renamed',
    'First',
  ]);
  assert.equal(
    isConfigDraftDirty(
      { header_title: 'Home', accordion_mode: true },
      { accordion_mode: true, header_title: 'Home' },
      '',
      '',
      false
    ),
    false
  );
});

test('deleting the final bottom group omits undefined properties from saved YAML', () => {
  const session = new EditorSessionController({
    userId: 'user',
    source: 'browser_storage',
    target: 'shared',
    config: { bottom_groups: { Utilities: ['map'] } },
    draftStorage: new EditorDraftStorage(new MemoryStorage()),
  });
  session.setConfig({ bottom_groups: undefined });
  assert.equal(session.yamlValid, true);
  assert.deepEqual(session.issues, []);
  assert.equal(Object.hasOwn(YamlConfigDocument.parse(session.rawYaml).toConfig()!, 'bottom_groups'), false);
  session.destroy();
});

test('unresolved aliases remain recoverable YAML errors and can be repaired', () => {
  const session = makeSession(new EditorDraftStorage(new MemoryStorage()));
  assert.doesNotThrow(() => session.setRawYaml('custom_groups: *missing\n'));
  assert.equal(session.yamlValid, false);
  assert.equal(session.config.header_title, 'Home');
  assert.match(session.issues[0].message, /Unresolved alias/);
  assert.equal(session.issues[0].route, 'yaml');
  assert.equal(session.rawYaml, 'custom_groups: *missing\n');
  session.setRawYaml('header_title: Repaired\n');
  assert.equal(session.yamlValid, true);
  assert.deepEqual(session.issues, []);
  session.destroy();
});

test('undoing all edits removes this session draft without deleting unopened recovery copies', async () => {
  const drafts = new EditorDraftStorage(new MemoryStorage());
  const session = makeSession(drafts);
  session.setRawYaml('header_title: Draft\n');
  await new Promise((resolve) => setTimeout(resolve, 5));
  const saved = drafts.read('user-a', 'home_assistant_profile', 'profile-a')!;
  const unopened = makeSession(drafts);
  unopened.setRoute('appearance');
  assert.deepEqual(drafts.read('user-a', 'home_assistant_profile', 'profile-a'), saved);
  unopened.destroy();
  session.setRawYaml(session.baselineRawYaml);
  assert.equal(session.dirty, false);
  session.destroy();
  assert.equal(drafts.read('user-a', 'home_assistant_profile', 'profile-a'), undefined);
  assert.equal(makeSession(drafts).draftState().state, 'none');
});

test('undo after resuming a recovery draft removes the recovery copy immediately', () => {
  const drafts = new EditorDraftStorage(new MemoryStorage());
  const original = makeSession(drafts);
  original.setRawYaml('header_title: Draft\n');
  original.destroy();
  const resumed = makeSession(drafts);
  const offer = resumed.draftState();
  assert.equal(offer.state, 'matching');
  if (offer.state === 'none') throw new Error('Missing recovery draft');
  resumed.resumeDraft(offer.draft);
  resumed.setRawYaml(resumed.baselineRawYaml);
  resumed.destroy();
  assert.equal(resumed.draftState().state, 'none');
});

test('reversing visual visibility clears a saved draft and restores exact YAML', async () => {
  const drafts = new EditorDraftStorage(new MemoryStorage());
  const rawYaml = '# keep me\nheader_title: Home\ncustom_groups: { Main: [lovelace] }\n';
  const session = makeSession(drafts, { rawYaml });
  session.setConfig({ ...session.config, hidden_items: ['energy'] });
  await new Promise((resolve) => setTimeout(resolve, 10));
  assert.equal(session.draftState().state, 'matching');
  session.setConfig({ ...session.config, hidden_items: [] });
  assert.equal(session.dirty, false);
  assert.equal(session.rawYaml, rawYaml);
  assert.equal(session.config.hidden_items, undefined);
  session.destroy();
  assert.equal(makeSession(drafts, { rawYaml }).draftState().state, 'none');
});

test('undoing multiple toggles preserves an earlier YAML edit, hidden order and implicit custom visibility', () => {
  const drafts = new EditorDraftStorage(new MemoryStorage());
  const session = makeSession(drafts);
  const edited = '# manual edit\nhidden_items: [map, energy]\nnew_items:\n  - title: Shopping\n    url_path: /todo\n';
  session.setRawYaml(edited);
  const link = session.config.new_items![0];
  session.setConfig({ hidden_items: ['energy'], new_items: [{ ...link, show_in_sidebar: false }] });
  session.setConfig({ hidden_items: ['energy', 'map'], new_items: [{ ...link, show_in_sidebar: false }] });
  assert.equal(session.config.new_items![0].show_in_sidebar, false);
  session.setConfig({ hidden_items: ['energy', 'map'], new_items: [{ ...link, show_in_sidebar: true }] });
  assert.equal(session.rawYaml, edited);
  assert.equal(session.dirty, true);
  session.destroy();
  assert.equal(drafts.read('user-a', 'home_assistant_profile', 'profile-a')?.rawYaml, edited);
});
