import assert from 'node:assert/strict';
import test from 'node:test';
import { BOTTOM_SECTION, PANEL_AREA } from '../../src/constants/config-area';
import { loadClassMethod } from './helpers/source-method';

const dialogPath = 'src/components/sidebar-dialog.ts';
const panelsPath = 'src/components/editor/sidebar-dialog-panels.ts';

test('bottom-group sorting preserves its section and toggles sort direction', () => {
  const sort = loadClassMethod(panelsPath, '_sortItems', { BOTTOM_SECTION });
  const context: any = {
    hass: { localize: () => '', panels: { z: { title: 'Zulu' }, a: { title: 'Alpha' } } },
    _sidebarConfig: { bottom_groups: { System: ['z', 'a'] }, custom_groups: { Main: ['energy'] } },
    _dispatchConfig() {},
  };
  sort.call(context, 'System', BOTTOM_SECTION.BOTTOM_GROUPS);
  assert.deepEqual(context._sidebarConfig, { bottom_groups: { System: ['a', 'z'] }, custom_groups: { Main: ['energy'] } });
  sort.call(context, 'System', BOTTOM_SECTION.BOTTOM_GROUPS);
  assert.deepEqual(context._sidebarConfig.bottom_groups.System, ['z', 'a']);
});

test('preview item clicks select the bottom-group editor', () => {
  const clicked = loadClassMethod(panelsPath, 'clickedPanelInPreview', { BOTTOM_SECTION, PANEL_AREA });
  const context: any = { _sidebarConfig: { bottom_groups: { System: ['energy'] } } };
  clicked.call(context, 'energy', 'System');
  assert.equal(context._selectedGroup, null);
  assert.equal(context._selectedBottomGroup, 'System');
  assert.equal(context._selectedBottom, BOTTOM_SECTION.BOTTOM_GROUPS);
  assert.equal(context._selectedTab, PANEL_AREA.BOTTOM_PANELS);
});

test('renaming a group migrates its pin and visibility rule', async () => {
  const action = loadClassMethod(panelsPath, '_handleGroupAction', {
    showPromptDialog: async () => 'Renamed',
  });
  const context: any = {
    _sidebarConfig: {
      custom_groups: { Old: ['energy'] }, default_collapsed: ['Old'],
      pinned_groups: { Old: { icon: 'mdi:home' }, Other: true },
      visibility_templates: { groups: { Old: '{{ false }}' }, items: { energy: '{{ true }}' } },
    },
    _dispatchConfig() {}, requestUpdate() {},
  };
  await action.call(context, 'rename', 'Old');
  assert.deepEqual(context._sidebarConfig.custom_groups, { Renamed: ['energy'] });
  assert.deepEqual(context._sidebarConfig.default_collapsed, ['Renamed']);
  assert.deepEqual(context._sidebarConfig.pinned_groups, { Renamed: { icon: 'mdi:home' }, Other: true });
  assert.deepEqual(context._sidebarConfig.visibility_templates, { groups: { Renamed: '{{ false }}' }, items: { energy: '{{ true }}' } });
});

test('preview badges recover after empty values and switching between text and icons', () => {
  const children: any[] = [];
  const makeNode = (tag: string) => ({ tag, hidden: false, classList: { add() {} }, setAttribute(name: string, value: string) { this[name] = value; } });
  const subscribe = loadClassMethod('src/components/editor/sidebar-dialog-preview.ts', '_subscribeNotification', {
    document: { createElement: makeNode }, isIcon: (value: string) => value.startsWith('mdi:'),
  });
  let callback!: (value: string) => void;
  subscribe.call({ _subscribeTemplate(_: string, cb: typeof callback) { callback = cb; } }, {
    querySelector(selector: string) { return selector === 'div.icon-item' ? { appendChild(node: any) { children.push(node); } } : undefined; },
  }, '{{ value }}');
  const [badge, icon] = children;
  callback(''); assert.equal(badge.hidden, true); assert.equal(icon.hidden, true);
  callback('5'); assert.equal(badge.hidden, false); assert.equal(badge.textContent, '5'); assert.equal(icon.hidden, true);
  callback('mdi:home'); assert.equal(badge.hidden, true); assert.equal(icon.hidden, false); assert.equal(icon.icon, 'mdi:home');
  callback('8'); assert.equal(badge.hidden, false); assert.equal(badge.textContent, '8'); assert.equal(icon.hidden, true);
  assert.equal(children.length, 2);
});

test('closed preview drawer does not capture Tab or Escape', () => {
  const keydown = loadClassMethod(dialogPath, '_previewKeydown');
  for (const key of ['Tab', 'Escape']) {
    keydown.call({ _previewOpen: false }, { key, preventDefault() { assert.fail('closed preview must not intercept keys'); } });
  }
});

test('editor choice identifies the current audience and names the built-in route', async () => {
  for (const [source, audience] of [
    ['home_assistant_config', 'shared sidebar'],
    ['home_assistant_profile', 'personal sidebar'],
    ['browser_storage', 'groups and layout'],
  ]) {
    const edit = loadClassMethod('src/utilities/model/dialog-handler.ts', '_handleEditModeAttempt', {
      ALERT_MSG: { HAS_SIDEBAR_CONFIG_WARNING: 'Reset warning' },
      getConfigSource: () => source,
    });
    const dialog = { _open: true };
    let opened = false;
    await edit.call({
      _organizer: { _hasSidebarConfig: true },
      _waitForSidebarDialog: async () => dialog,
      _confirm: async (message: string, primary: string, secondary: string) => {
        assert.ok(message.includes(audience) && message.includes('Reset warning'));
        assert.equal(primary, 'Edit with Organizer');
        assert.equal(secondary, 'Open Home Assistant editor');
        return false;
      },
      _injectOrganizerButton: () => { opened = true; },
    });
    assert.ok(dialog._open && opened);
  }
});

test('inherited layouts only suggest creating a copy when the member has write access', () => {
  const audience = loadClassMethod(dialogPath, '_targetAudience', { isHomeAssistantConfigSource: () => true });
  for (const writable of [true, false]) {
    const message = audience.call({
      _configSource: 'home_assistant_profile',
      _profileInfo: { profile_exists: false, allow_write: writable },
      canWriteCurrentSource: writable,
    });
    assert.equal(message.includes('personal copy'), writable);
    assert.equal(message.includes('Read-only'), !writable);
  }
});

test('restore stops when a draft was edited or the target switched during confirmation', async () => {
  for (const scenario of ['dirty', 'edited', 'switched']) {
    const state = {
      _session: { dirty: scenario === 'dirty' },
      _configSource: 'home_assistant_config',
      _withSaveLock: () => assert.fail('unexpected write'),
    };
    const restore = loadClassMethod(dialogPath, '_restorePreviousVersion', {
      showConfirmDialog: async () => {
        assert.notEqual(scenario, 'dirty');
        if (scenario === 'switched') state._session = { dirty: false };
        else state._session.dirty = true;
        return true;
      },
    });
    await restore.call(state);
  }
});
