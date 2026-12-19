import assert from 'node:assert/strict';
import test from 'node:test';
import { loadClassMethod } from './helpers/source-method';
const path = 'src/components/sidebar-dialog.ts';
const deferred = () => {
  let resolve!: (value: any) => void;
  const promise = new Promise<any>((done) => { resolve = done; });
  return { promise, resolve };
};
const context = () => ({
  _connected: true, _profileLoadGeneration: 0, _configSource: 'home_assistant_config',
  _sidebarConfig: { header_title: 'Original' }, _selectedProfile: 'shared',
  _session: { destroy() {} }, _sessionIdentity: 'same-revision',
  _resetLoadedSession: loadClassMethod(path, '_resetLoadedSession'),
  _refreshHaConfigInfo: async () => {}, hass: { user: { id: 'admin' } },
});
const reload = (read: () => Promise<any>) => loadClassMethod(path, '_reloadHomeAssistantConfig', {
  HomeAssistantConfigProvider: class { read = read; },
  setStorage() {}, getHaConfigCacheKey: () => 'cache', STORAGE: {}, showToast() {}, ALERT_MSG: {},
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
  state._session = { destroy() { destroyed = true; } };
  await reload(async () => ({ valid: true, config: { header_title: 'Published' }, rawYaml: 'header_title: Published\n', revision: 'r1' })).call(state, false);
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
