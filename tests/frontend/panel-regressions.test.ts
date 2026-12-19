import assert from 'node:assert/strict';
import test from 'node:test';

import { loadClassMethod } from './helpers/source-method';

const source = 'src/components/editor/sidebar-dialog-panels.ts';
const cleanup = loadClassMethod(source, '_removeGroupSettings');

for (const section of ['custom_groups', 'bottom_groups']) {
  test(`deleting a ${section} group removes its rules and defaults without touching other groups`, () => {
    const config = {
      default_collapsed: ['Deleted', 'Kept'],
      pinned_groups: { Deleted: true, Kept: true },
      visibility_templates: { groups: { Deleted: '{{ false }}', Kept: '{{ true }}' }, items: { map: '{{ true }}' } },
    };
    const owner = { _sidebarConfig: config };
    cleanup.call(owner, 'Deleted', section);
    assert.deepEqual(owner._sidebarConfig.default_collapsed, ['Kept']);
    assert.deepEqual(owner._sidebarConfig.pinned_groups, { Kept: true });
    assert.deepEqual(owner._sidebarConfig.visibility_templates.groups, { Kept: '{{ true }}' });
    assert.deepEqual(config.default_collapsed, ['Deleted', 'Kept']);
  });
}

test('deleting a group preserves settings shared by an identically named remaining group', () => {
  const owner = { _sidebarConfig: { bottom_groups: { Shared: ['map'] }, default_collapsed: ['Shared'] } };
  cleanup.call(owner, 'Shared', 'custom_groups');
  assert.deepEqual(owner._sidebarConfig.default_collapsed, ['Shared']);
});

test('deleting the final bottom group omits the YAML key', async () => {
  const remove = loadClassMethod(source, '_deleteBottomGroup', { showConfirmDialog: async () => true });
  const owner = {
    _sidebarConfig: { bottom_groups: { Last: ['map'] }, default_collapsed: ['Last'] },
    _selectedBottomGroup: 'Last',
    _removeGroupSettings: cleanup,
    _dispatchConfig() {},
    requestUpdate() {},
  };
  await remove.call(owner, 'Last');
  assert.equal(Object.hasOwn(owner._sidebarConfig, 'bottom_groups'), false);
  assert.deepEqual(owner._sidebarConfig.default_collapsed, []);
  assert.equal(owner._selectedBottomGroup, null);
});

test('group search matches names and visible children consistently for every group section', () => {
  const matches = loadClassMethod(source, '_matchesGroup');
  const owner = { _search: ' Energy ', _visibleItems: (ids: string[]) => ids.filter((id) => id === 'energy') };
  assert.equal(matches.call(owner, 'Energy tools', []), true);
  assert.equal(matches.call(owner, 'Utilities', ['energy']), true);
  assert.equal(matches.call(owner, 'Other', ['map']), false);
});

for (const confirmed of [false, true]) {
  test(`preview navigation ${confirmed ? 'discards confirmed' : 'preserves cancelled'} unfinished item input`, async () => {
    const select = loadClassMethod(source, 'selectItem', { showConfirmDialog: async () => confirmed });
    const owner = {
      _creatingItem: true, _newTitle: 'Draft', _newDestination: '/draft', _selectedItemId: null,
      _selectedGroup: null, _selectedBottomGroup: null, _dialog: {}, _rememberListPosition() {}, _focusDetail() {},
    };
    await select.call(owner, 'energy');
    assert.equal(owner._creatingItem, !confirmed);
    assert.equal(owner._selectedItemId, confirmed ? 'energy' : null);
    assert.equal(owner._newTitle, 'Draft');
    assert.equal(owner._newDestination, '/draft');
  });
}

test('custom group deletion publishes the cleaned configuration', async () => {
  const remove = loadClassMethod(source, '_handleGroupAction', { showConfirmDialog: async () => true });
  let published: any;
  const owner = {
    _sidebarConfig: {
      custom_groups: { Deleted: ['energy'], Kept: ['map'] },
      pinned_groups: { Deleted: true },
      default_collapsed: ['Deleted'],
      visibility_templates: { groups: { Deleted: '{{ false }}' } },
    },
    _removeGroupSettings: cleanup,
    _dispatchConfig(config: any) { published = config; },
    requestUpdate() {},
  };
  await remove.call(owner, 'delete', 'Deleted');
  assert.deepEqual(published.custom_groups, { Kept: ['map'] });
  assert.deepEqual(published.default_collapsed, []);
  assert.deepEqual(published.pinned_groups, {});
  assert.deepEqual(published.visibility_templates.groups, {});
});
