import {
  ALERT_MSG,
  BOTTOM_SECTION,
  BottomSectionKeys,
  CONFIG_AREA_LABELS,
  CONFIG_SECTION,
  ConfigSectionType,
  PANEL_AREA,
  PanelArea,
  PanelAreaTabs,
} from '@constants';
import {
  mdiChevronLeft,
  mdiChevronDown,
  mdiChevronUp,
  mdiDotsVertical,
  mdiDrag,
  mdiEyeOffOutline,
  mdiPin,
  mdiSortAlphabeticalVariant,
} from '@mdi/js';
import { SidebarConfig, PANEL_TYPE } from '@types';
import { createAlert, nextRender } from '@utilities/dom-utils';
import { getDefaultPanelUrlPath, getPanelTitleFromUrlPath } from '@utilities/panel';
import { safeCustomElement } from '@utilities/safe-custom-element';
import { showAlertDialog, showConfirmDialog, showPromptDialog } from '@utilities/show-dialog-box';
import { BaseEditor } from 'components/base-editor';
import { isEmpty } from 'es-toolkit/compat';
import { html, TemplateResult, nothing, PropertyValues, CSSResultGroup, css } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { repeat } from 'lit/directives/repeat.js';

import { SoPanelAll } from './shared/so-panel-all';
import { collectNotificationSettings, updateNotificationSetting } from './workbench/notification-settings';
import { getItemPlacement, moveItemToPlacement, type ItemPlacement } from './workbench/organization';

@safeCustomElement('sidebar-dialog-panels')
export class SidebarDialogPanels extends BaseEditor {
  constructor() {
    super(CONFIG_SECTION.PANELS);
  }
  @property({ attribute: false }) _sidebarConfig!: SidebarConfig;
  @property({ type: String, attribute: 'workbench-mode', reflect: true }) workbenchMode?: 'layout' | 'items';

  @state() private _selectedTab: PANEL_AREA = PANEL_AREA.ALL_ITEMS;
  @state() public _selectedBottom: BOTTOM_SECTION = BOTTOM_SECTION.BOTTOM_ITEMS;
  @state() public _selectedGroup: string | null = null;
  @state() private _selectedNotification: string | null = null;
  @state() private _reloadPanelItems: boolean = false;
  @state() private _selectedItemId: string | null = null;
  @state() private _search = '';
  @state() private _showHidden = false;
  @state() private _creatingItem = false;
  @state() private _newTitle = '';
  @state() private _newDestination = '';
  @state() private _newPlacement: ItemPlacement = { section: 'ungrouped' };
  private _listScroll = 0;
  @state() private _prevTab: PANEL_AREA | null = null;

  @query('so-panel-all') private _panelAll?: SoPanelAll;

  protected willUpdate(_changedProperties: PropertyValues): void {
    if (_changedProperties.has('workbenchMode')) {
      this._selectedTab = this.workbenchMode === 'items' ? PANEL_AREA.VISIBILITY : PANEL_AREA.CUSTOM_GROUPS;
      this._selectedGroup = null;
      this._selectedBottomGroup = null;
    }
    if (_changedProperties.has('_selectedTab')) {
      const prevTab = _changedProperties.get('_selectedTab') as PANEL_AREA | undefined;
      const currentTab = this._selectedTab;
      if (prevTab !== currentTab) {
        this._prevTab = prevTab || null;
      }
    }
  }
  protected updated(_changedProperties: PropertyValues) {
    if (_changedProperties.has('_selectedTab') && this._selectedTab !== undefined) {
      const selectedTab = this._selectedTab;
      if (selectedTab !== PANEL_AREA.CUSTOM_GROUPS) {
        this._selectedGroup = null;
      }
    }

    if (
      _changedProperties.has('_selectedBottom') &&
      this._selectedBottom !== undefined &&
      this._selectedTab === PANEL_AREA.BOTTOM_PANELS
    ) {
      const bottomSectionActive = this._selectedBottom as BOTTOM_SECTION;
      this._dialog._dialogPreview._toggleBottomPanel(bottomSectionActive);
    }

    if (_changedProperties.has('_selectedGroup')) {
      this._dialog._dialogPreview._toggleGroup(this._selectedGroup);
    }

    if (_changedProperties.has('_selectedNotification')) {
      const notify = this._selectedNotification || '';
      if (!notify) {
        this._dialog._dialogPreview._toggleGroup(notify);
      }
      const customGroups = this._sidebarConfig.custom_groups || {};
      const bottomItems = this._sidebarConfig.bottom_items || [];
      let toShow = '';
      const inGroup = Object.keys(customGroups).find((key) => customGroups[key].includes(notify));
      const inBottom = bottomItems.includes(notify);
      if (inGroup) {
        toShow = inGroup;
      } else if (inBottom) {
        toShow = BOTTOM_SECTION.BOTTOM_ITEMS; // or BOTTOM_SECTION.BOTTOM_GRID_ITEMS, depending on where it is, for simplicity we can just toggle bottom items
      }
      this._dialog._dialogPreview._toggleGroup(toShow);
    }
  }

  protected render() {
    if (this.workbenchMode === 'items') {
      return html`
        <div class="rules-layout">
          <so-panel-visibility
            flattened
            .hass=${this.hass}
            ._store=${this._store}
            ._sidebarConfig=${this._sidebarConfig}
          ></so-panel-visibility>
          <section class="rule-section">
            <div class="rule-heading">
              <h2>Notification badges</h2>
              <p>Show a template result beside any sidebar item.</p>
            </div>
            ${this._renderNotificationConfig()}
          </section>
        </div>
      `;
    }

    if (this.workbenchMode === 'layout') {
      return this._renderLayoutWorkbench();
    }

    const options = PanelAreaTabs;
    const tabSelector = html` <ha-control-select
      .value=${this._selectedTab}
      .options=${options}
      @value-changed=${(ev: CustomEvent) => {
        this._selectedTab = ev.detail.value;
      }}
    ></ha-control-select>`;

    const panelContent = {
      [PANEL_AREA.ALL_ITEMS]: this._renderAllItems(),
      [PANEL_AREA.BOTTOM_PANELS]: this._renderBottomItems(),
      [PANEL_AREA.CUSTOM_GROUPS]:
        this._selectedGroup === null ? this._renderCustomGroupList() : this._renderEditGroup(),
      [PANEL_AREA.VISIBILITY]: this._renderHiddenItems(),
      [PANEL_AREA.NOTIFICATIONS]: this._renderNotificationConfig(),
    };
    return html`
      ${this.workbenchMode ? nothing : html`<div class="groups-menu-header">${tabSelector}</div>`}
      <div class="config-content">${panelContent[this._selectedTab]}</div>
    `;
  }

  private _renderLayoutWorkbench(): TemplateResult {
    if (this._creatingItem) return this._renderItemCreation();
    if (this._selectedItemId) return this._renderItemEditor(this._selectedItemId);
    if (this._selectedGroup !== null) return this._renderGroupEditor('custom_groups', this._selectedGroup);
    if (this._selectedBottomGroup !== null) return this._renderGroupEditor('bottom_groups', this._selectedBottomGroup);

    const config = this._sidebarConfig;
    const defaultPanel = getDefaultPanelUrlPath(this.hass);
    const groups = Object.entries(config.custom_groups || {});
    const assigned = new Set(this._dialog.pickedItems);
    const ungrouped = [...new Set([...this._dialog._initCombiPanels, ...(config.move_settings_from_fixed && this.hass.panels.config ? ['config'] : [])])].filter(
      (id) => !assigned.has(id) && id !== defaultPanel && (config.move_settings_from_fixed || id !== 'config')
    );
    const visibleGroups = groups.filter(([name, ids]) => this._matchesGroup(name, ids));
    const visibleBottomGroups = Object.entries(config.bottom_groups || {})
      .filter(([name, ids]) => this._matchesGroup(name, ids));
    const groupList = html`<div class="organizer-groups">
      ${visibleGroups.map(([group, ids]) =>
        this._renderOrganizerGroup(
          'custom_groups',
          group,
          ids,
          groups.findIndex(([name]) => name === group)
        )
      )}
    </div>`;
    return html`
      <div class="organizer-toolbar">
        <ha-textfield
          label="Search items and groups"
          .value=${this._search}
          @input=${(event: Event) => {
            this._search = (event.target as HTMLInputElement).value;
          }}
        ></ha-textfield>
        <label class="check-label">
          <input type="checkbox"
            .checked=${this._showHidden}
            @change=${(event: Event) => {
              this._showHidden = (event.target as HTMLInputElement).checked;
            }}
          />Show hidden items
        </label>
      </div>
      <div class="organizer-add-actions">
        <ha-button appearance="accent" @click=${() => this._startItemCreation()}>Add item</ha-button>
        <ha-button appearance="plain" @click=${this._togglePromptNewGroup}>Add group</ha-button>
      </div>
      <div class="organizer-list" aria-label="Sidebar items in display order" @keydown=${this._jumpToListEdge}>
        ${this._visibleItems([defaultPanel]).map((id) => this._renderOrganizerItem(id))}
        ${!this._search
          ? html`<ha-sortable handle-selector=".group-drag" @item-moved=${this._groupMoved}>${groupList}</ha-sortable>`
          : groupList}
        ${this._visibleItems(ungrouped).map((id) => this._renderOrganizerItem(id))}
        ${visibleBottomGroups.map(([group, ids]) =>
          this._renderOrganizerGroup('bottom_groups', group, ids, Object.keys(config.bottom_groups || {}).indexOf(group))
        )}
        ${this._renderFlatSection('bottom_items', 'Bottom items')}
        ${this._renderFlatSection('bottom_grid_items', 'Bottom grid')}
        ${!config.move_settings_from_fixed
          ? this._visibleItems(['config']).map((id) => this._renderOrganizerItem(id))
          : nothing}
      </div>
      ${this._search && !this._dialog._initCombiPanels.some((id) => this._matchesItem(id)) && !visibleGroups.length && !visibleBottomGroups.length
        ? html`<p class="empty-state">No matching items. Try another name or destination.</p>`
        : nothing}
      <details class="organizer-extra">
        <summary>Bottom groups</summary>
        <p>Keep utility groups above the fixed Settings item.</p>
        <ha-button appearance="plain" @click=${this._addBottomGroup}>Add bottom group</ha-button>
      </details>
    `;
  }

  private _jumpToListEdge(event: KeyboardEvent): void {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !['Home', 'End'].includes(event.key)) return;
    if (!(event.target as HTMLElement).matches('.item-open, .group-open')) return;
    const rows = (event.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>('.item-open, .group-open');
    event.preventDefault();
    rows[event.key === 'Home' ? 0 : rows.length - 1]?.focus();
  }

  private _matchesGroup(name: string, ids: string[]): boolean {
    return name.toLocaleLowerCase().includes(this._search.trim().toLocaleLowerCase()) ||
      this._visibleItems(ids).length > 0;
  }

  private _visibleItems(ids: string[]): string[] {
    return ids.filter((id) => (this._showHidden || !this._isItemHidden(id)) && this._matchesItem(id));
  }

  private _matchesItem(id: string): boolean {
    const info = this._getPanelInfo(id);
    return [id, info.title, info.url_path].some((value) =>
      String(value || '')
        .toLocaleLowerCase()
        .includes(this._search.trim().toLocaleLowerCase())
    );
  }

  private _isItemHidden(id: string): boolean {
    return Boolean(
      this._sidebarConfig.hidden_items?.includes(id) ||
      this._sidebarConfig.new_items?.some((item) => item.title === id && item.show_in_sidebar === false)
    );
  }

  private _renderOrganizerGroup(
    section: 'custom_groups' | 'bottom_groups',
    group: string,
    ids: string[],
    index: number
  ): TemplateResult {
    if (section === 'custom_groups' && group === PANEL_TYPE.UNCATEGORIZED_ITEMS)
      return html`${this._visibleItems(ids).map((id) => this._renderOrganizerItem(id))}`;
    const groups = Object.keys(this._sidebarConfig[section] || {});
    return html`<section class="organizer-group" data-group=${group}>
      <div class="organizer-group-heading">
        ${section === 'custom_groups' && !this._search
          ? html`<ha-icon-button class="group-drag" .label=${`Drag ${group} group`} .path=${mdiDrag}></ha-icon-button>`
          : nothing}
        <button class="group-open" @click=${() => this._selectGroup(section, group)}>
          <strong>${group}</strong
          ><small
            >${ids.length}
            ${ids.length === 1 ? 'item' : 'items'}${section === 'bottom_groups'
              ? ' · Bottom group'
              : ''}${this._isGroupCollapsed(group) ? ' · Starts collapsed' : ''}${this._isGroupPinned(group)
              ? ' · Pinned'
              : ''}</small
          >
        </button>
        <ha-icon-button
          .label=${`Move ${group} group up`}
          .path=${mdiChevronUp}
          .disabled=${index === 0}
          @click=${() => this._moveOrganizerGroup(section, index, index - 1)}
        ></ha-icon-button>
        <ha-icon-button
          .label=${`Move ${group} group down`}
          .path=${mdiChevronDown}
          .disabled=${index === groups.length - 1}
          @click=${() => this._moveOrganizerGroup(section, index, index + 1)}
        ></ha-icon-button>
      </div>
      <div class="organizer-group-items">
        ${this._visibleItems(ids).map((id) => this._renderOrganizerItem(id))}${!ids.length
          ? html`<button class="empty-group" @click=${() => this._selectGroup(section, group)}>
              Add items to this group
            </button>`
          : nothing}
      </div>
    </section>`;
  }

  private _renderFlatSection(
    section: 'bottom_items' | 'bottom_grid_items',
    title: string
  ): TemplateResult | typeof nothing {
    const ids = this._visibleItems(this._sidebarConfig[section] || []);
    return ids.length
      ? html`<section class="organizer-group">
          <h2 class="flat-heading">${title}</h2>
          ${ids.map((id) => this._renderOrganizerItem(id))}
        </section>`
      : nothing;
  }

  private _renderOrganizerItem(id: string, index?: number, placement?: ItemPlacement): TemplateResult {
    const info = this._getPanelInfo(id);
    const hidden = this._isItemHidden(id);
    const notification = collectNotificationSettings(this._sidebarConfig)[id];
    const rule = this._sidebarConfig.visibility_templates?.items?.[id];
    const items = placement ? this._placementItems(placement) : [];
    return html`<div class="organizer-item" data-item=${id}>
      ${placement
        ? html`<ha-icon-button class="item-drag" .label=${`Drag ${info.title}`} .path=${mdiDrag}></ha-icon-button>`
        : nothing}
      <button class="item-open" @click=${() => this.selectItem(id)}>
        <ha-icon icon=${info.icon || 'mdi:view-dashboard-outline'}></ha-icon
        ><span
          ><strong>${info.title || id}</strong
          ><small
            >${info.url_path || id}${hidden ? ' · Hidden' : ''}${notification ? ' · Badge' : ''}${rule
              ? ' · Conditional'
              : ''}</small
          ></span
        >
      </button>
      ${placement
        ? html`<ha-icon-button
              .label=${`Move ${info.title} up`}
              .path=${mdiChevronUp}
              .disabled=${index === 0}
              @click=${() => this._moveOrganizerItem(placement, index!, index! - 1)}
            ></ha-icon-button
            ><ha-icon-button
              .label=${`Move ${info.title} down`}
              .path=${mdiChevronDown}
              .disabled=${index === items.length - 1}
              @click=${() => this._moveOrganizerItem(placement, index!, index! + 1)}
            ></ha-icon-button>`
        : nothing}
    </div>`;
  }

  private _placementOptions(): { label: string; placement: ItemPlacement }[] {
    return [
      { label: 'Main area · Ungrouped', placement: { section: 'ungrouped' } },
      ...Object.keys(this._sidebarConfig.custom_groups || {})
        .filter((group) => group !== PANEL_TYPE.UNCATEGORIZED_ITEMS)
        .map((group) => ({ label: group, placement: { section: 'custom_groups' as const, group } })),
      ...Object.keys(this._sidebarConfig.bottom_groups || {}).map((group) => ({
        label: `${group} · Bottom group`,
        placement: { section: 'bottom_groups' as const, group },
      })),
      { label: 'Bottom items', placement: { section: 'bottom_items' } },
      { label: 'Bottom grid', placement: { section: 'bottom_grid_items' } },
    ];
  }

  private _renderPlacementSelect(value: ItemPlacement, change: (placement: ItemPlacement) => void): TemplateResult {
    return html`<label class="placement-field"
      ><span>Placement</span
      ><select
        aria-label="Item placement"
        @change=${(event: Event) => change(JSON.parse((event.target as HTMLSelectElement).value) as ItemPlacement)}
      >
        ${this._placementOptions().map(
          (option) =>
            html`<option
              value=${JSON.stringify(option.placement)}
              ?selected=${JSON.stringify(option.placement) === JSON.stringify(value)}
            >
              ${option.label}
            </option>`
        )}
      </select></label
    >`;
  }

  private _renderItemEditor(id: string): TemplateResult {
    const info = this._getPanelInfo(id);
    const custom = this._sidebarConfig.new_items?.some((item) => item.title === id);
    const placement = getItemPlacement(this._sidebarConfig, id);
    const fixed =
      id === getDefaultPanelUrlPath(this.hass) || (id === 'config' && !this._sidebarConfig.move_settings_from_fixed);
    const groupRule = placement.group && this._sidebarConfig.visibility_templates?.groups?.[placement.group];
    const notification = collectNotificationSettings(this._sidebarConfig)[id] || '';
    return html`
      ${this._renderBackButton()}
      <div class="detail-heading">
        <h2 tabindex="-1">${info.title || id}</h2>
        <ha-button appearance="plain" @click=${() => this._dialog.showPreview(placement.group, id)}
          >Show in preview</ha-button
        >
      </div>
      ${fixed
        ? html`<p class="field-help">Home Assistant keeps this item fixed.</p>`
        : this._renderPlacementSelect(placement, (next) => this._moveTo(id, next))}
      <label class="check-label">
        <input type="checkbox"
          .checked=${!this._isItemHidden(id)}
          .disabled=${id === getDefaultPanelUrlPath(this.hass)}
          @change=${(event: Event) => this._setItemVisible(id, (event.target as HTMLInputElement).checked)}
        />Show in sidebar
      </label>
      ${!fixed && placement.section !== 'ungrouped'
        ? html`<div class="item-order-actions">
            <span
              >Order in
              ${placement.group || (placement.section === 'bottom_items' ? 'bottom items' : 'bottom grid')}</span
            ><ha-button
              appearance="plain"
              .disabled=${this._placementItems(placement).indexOf(id) <= 0}
              @click=${() =>
                this._moveOrganizerItem(
                  placement,
                  this._placementItems(placement).indexOf(id),
                  this._placementItems(placement).indexOf(id) - 1
                )}
              >Move up</ha-button
            ><ha-button
              appearance="plain"
              .disabled=${this._placementItems(placement).indexOf(id) >= this._placementItems(placement).length - 1}
              @click=${() =>
                this._moveOrganizerItem(
                  placement,
                  this._placementItems(placement).indexOf(id),
                  this._placementItems(placement).indexOf(id) + 1
                )}
              >Move down</ha-button
            >
          </div>`
        : nothing}
      ${custom
        ? html`<sidebar-dialog-new-items
            embedded
            .itemTitle=${id}
            .hass=${this.hass}
            ._store=${this._store}
            ._sidebarConfig=${this._sidebarConfig}
            @item-renamed=${(event: CustomEvent) => {
              this._selectedItemId = event.detail.title;
            }}
            @item-deleted=${this._backToList}
          ></sidebar-dialog-new-items>`
        : html`<p class="field-help">Destination <strong>${info.url_path || id}</strong> · Home Assistant controls this name.</p>`}
      <details class="organizer-extra">
        <summary>Badge and conditional visibility</summary>
        <ha-selector
          label="Notification badge"
          .hass=${this.hass}
          .selector=${{ template: { preview: true } }}
          .value=${notification}
          @value-changed=${(event: CustomEvent) => {
            event.stopPropagation();
            this._setNotificationSetting(id, event.detail.value || undefined);
          }}
        ></ha-selector>
        ${groupRule
          ? html`<p class="field-help">
              This group has a visibility rule. The group rule takes priority over the item rule.
            </p>`
          : nothing}
        <ha-selector
          label="Show when"
          .hass=${this.hass}
          .selector=${{ template: { preview: true } }}
          .value=${this._sidebarConfig.visibility_templates?.items?.[id] || ''}
          @value-changed=${(event: CustomEvent) => {
            event.stopPropagation();
            this._setVisibilityRule('items', id, event.detail.value);
          }}
        ></ha-selector>
      </details>
    `;
  }

  private _renderGroupEditor(section: 'custom_groups' | 'bottom_groups', group: string): TemplateResult {
    const placement: ItemPlacement = { section, group };
    const ids = this._placementItems(placement);
    const defaultPanel = getDefaultPanelUrlPath(this.hass);
    const candidates = this._dialog._initCombiPanels.filter(
      (id) =>
        !ids.includes(id) && id !== defaultPanel && (this._sidebarConfig.move_settings_from_fixed || id !== 'config')
    );
    return html`
      ${this._renderBackButton()}
      <div class="detail-heading">
        <h2 tabindex="-1">${group}</h2>
        <ha-button appearance="plain" @click=${() => this._dialog.showPreview(group)}>Show in preview</ha-button>
      </div>
      <div class="group-settings">
        <label class="check-label">
          <input type="checkbox"
            .checked=${this._isGroupCollapsed(group)}
            @change=${() => this._handleGroupAction('collapsed-group', group)}
          />Start collapsed
        </label>
        ${section === 'custom_groups' ? this._renderPinGroupForms(group) : nothing}
      </div>
      <ha-sortable
        handle-selector=".item-drag"
        .configValue=${section}
        .customGroup=${group}
        @item-moved=${this._itemMoved}
        ><div class="group-editor-items">
          ${ids.map((id, index) => this._renderOrganizerItem(id, index, placement))}
        </div></ha-sortable
      >
      ${!ids.length
        ? html`<p class="empty-state">This group is empty. Add an existing item or create a link.</p>`
        : nothing}
      <ha-selector
        label="Add or move an item"
        .hass=${this.hass}
        .selector=${{
          select: {
            mode: 'dropdown',
            options: candidates.map((id) => ({
              value: id,
              label: `${this._getPanelInfo(id).title || id} · ${this._getPanelInfo(id).url_path || id}`,
            })),
          },
        }}
        .value=${''}
        @value-changed=${(event: CustomEvent) => {
          event.stopPropagation();
          if (event.detail.value) this._moveTo(event.detail.value, placement);
        }}
      ></ha-selector>
      <ha-button appearance="plain" @click=${() => this._startItemCreation(placement)}
        >Create new item in this group</ha-button
      >
      <details class="organizer-extra">
        <summary>Group options</summary>
        <ha-selector
          label="Show group when"
          .hass=${this.hass}
          .selector=${{ template: { preview: true } }}
          .value=${this._sidebarConfig.visibility_templates?.groups?.[group] || ''}
          @value-changed=${(event: CustomEvent) => {
            event.stopPropagation();
            this._setVisibilityRule('groups', group, event.detail.value);
          }}
        ></ha-selector>
        ${section === 'custom_groups'
          ? html`<ha-button appearance="plain" @click=${() => this._handleGroupAction('rename', group)}
                >Rename group</ha-button
              ><ha-button
                appearance="plain"
                destructive
                @click=${async () => {
                  await this._handleGroupAction('delete', group);
                  if (!Object.hasOwn(this._sidebarConfig.custom_groups || {}, group)) this._backToList();
                }}
                >Delete group</ha-button
              >`
          : html`<ha-button appearance="plain" destructive @click=${() => this._deleteBottomGroup(group)}
              >Delete group</ha-button
            >`}
      </details>
    `;
  }

  private _renderItemCreation(): TemplateResult {
    return html`${this._renderBackButton()}
      <h2 tabindex="-1">Add item</h2>
      <ha-textfield
        label="Item name"
        .value=${this._newTitle}
        @input=${(event: Event) => {
          this._newTitle = (event.target as HTMLInputElement).value;
        }}
      ></ha-textfield>
      <ha-textfield
        label="Destination"
        .value=${this._newDestination}
        helper="Home Assistant path or full URL. Leave blank for an action."
        @input=${(event: Event) => {
          this._newDestination = (event.target as HTMLInputElement).value;
        }}
      ></ha-textfield>
      ${this._renderPlacementSelect(this._newPlacement, (placement) => {
        this._newPlacement = placement;
      })}
      ${this._sidebarConfig.new_items?.some((item) => item.title === this._newTitle.trim()) ||
      Object.hasOwn(this.hass.panels || {}, this._newTitle.trim())
        ? html`<p role="alert">An item with this name already exists.</p>`
        : nothing}
      <ha-button
        appearance="accent"
        .disabled=${!this._newTitle.trim() ||
        this._sidebarConfig.new_items?.some((item) => item.title === this._newTitle.trim()) ||
        Object.hasOwn(this.hass.panels || {}, this._newTitle.trim())}
        @click=${this._createItem}
        >Add to sidebar</ha-button
      >`;
  }

  private _placementItems(placement: ItemPlacement): string[] {
    if (placement.section === 'custom_groups' || placement.section === 'bottom_groups')
      return this._sidebarConfig[placement.section]?.[placement.group!] || [];
    return placement.section === 'ungrouped' ? [] : this._sidebarConfig[placement.section] || [];
  }

  private _moveTo(id: string, placement: ItemPlacement): void {
    this._sidebarConfig = moveItemToPlacement(this._sidebarConfig, id, placement);
    this._dispatchConfig(this._sidebarConfig);
    void this._dialog.updateComplete.then(() => this._dialog._dialogPreview?.revealItem(id));
  }

  private _moveOrganizerItem(placement: ItemPlacement, oldIndex: number, newIndex: number): void {
    const ids = this._placementItems(placement);
    if (newIndex < 0 || newIndex >= ids.length) return;
    const items = [...ids];
    items.splice(newIndex, 0, items.splice(oldIndex, 1)[0]);
    this._sidebarConfig =
      placement.section === 'custom_groups' || placement.section === 'bottom_groups'
        ? {
            ...this._sidebarConfig,
            [placement.section]: { ...this._sidebarConfig[placement.section], [placement.group!]: items },
          }
        : { ...this._sidebarConfig, [placement.section]: items };
    this._dispatchConfig(this._sidebarConfig);
  }

  private _moveOrganizerGroup(section: 'custom_groups' | 'bottom_groups', oldIndex: number, newIndex: number): void {
    const groups = Object.entries(this._sidebarConfig[section] || {});
    if (newIndex < 0 || newIndex >= groups.length) return;
    groups.splice(newIndex, 0, groups.splice(oldIndex, 1)[0]);
    this._sidebarConfig = { ...this._sidebarConfig, [section]: Object.fromEntries(groups) };
    this._dispatchConfig(this._sidebarConfig);
  }

  private _setItemVisible(id: string, visible: boolean): void {
    const hidden = (this._sidebarConfig.hidden_items || []).filter((item) => item !== id);
    const customIndex = this._sidebarConfig.new_items?.findIndex((item) => item.title === id) ?? -1;
    this._sidebarConfig = {
      ...this._sidebarConfig,
      hidden_items: visible || customIndex >= 0 ? hidden : [...hidden, id],
    };
    if (customIndex >= 0)
      this._sidebarConfig = {
        ...this._sidebarConfig,
        new_items: this._sidebarConfig.new_items!.map((item, index) =>
          index === customIndex ? { ...item, show_in_sidebar: visible } : item
        ),
      };
    this._dispatchConfig(this._sidebarConfig);
  }

  private _setVisibilityRule(type: 'items' | 'groups', id: string, value: string): void {
    const rules = { ...this._sidebarConfig.visibility_templates?.[type] };
    if (value) rules[id] = value;
    else delete rules[id];
    this._sidebarConfig = {
      ...this._sidebarConfig,
      visibility_templates: { ...this._sidebarConfig.visibility_templates, [type]: rules },
    };
    this._dispatchConfig(this._sidebarConfig);
  }

  public async selectItem(id: string): Promise<void> {
    if (this._creatingItem) {
      if ((this._newTitle.trim() || this._newDestination.trim()) &&
          !(await showConfirmDialog(this, 'Discard the unfinished item and open the selected item?', 'Discard item', 'Keep creating'))) return;
      this._creatingItem = false;
    }
    this._rememberListPosition();
    this._selectedItemId = id;
    this._selectedGroup = null;
    this._selectedBottomGroup = null;
    void this._dialog._dialogPreview?.revealItem(id);
    this._focusDetail();
  }

  public revealIssue(path: Array<string | number>): void {
    const [section, key, index] = path;
    if (section === 'new_items' && typeof key === 'number') {
      const title = this._sidebarConfig.new_items?.[key]?.title;
      if (title) this.selectItem(title);
    } else if ((section === 'custom_groups' || section === 'bottom_groups') && typeof key === 'string') {
      const id = typeof index === 'number' ? this._sidebarConfig[section]?.[key]?.[index] : undefined;
      if (id) this.selectItem(id);
      else this._selectGroup(section, key);
    } else if (
      (section === 'bottom_items' || section === 'bottom_grid_items' || section === 'hidden_items') &&
      typeof key === 'number'
    ) {
      const id = this._sidebarConfig[section]?.[key];
      if (id) this.selectItem(id);
    }
  }

  private _selectGroup(section: 'custom_groups' | 'bottom_groups', group: string): void {
    this._rememberListPosition();
    this._selectedItemId = null;
    this._selectedGroup = section === 'custom_groups' ? group : null;
    this._selectedBottomGroup = section === 'bottom_groups' ? group : null;
    this._focusDetail();
  }

  private _startItemCreation(placement: ItemPlacement = { section: 'ungrouped' }): void {
    this._rememberListPosition();
    this._newPlacement = placement;
    this._creatingItem = true;
    this._newTitle = '';
    this._newDestination = '';
    this._focusDetail();
  }

  private _createItem = (): void => {
    const title = this._newTitle.trim();
    if (
      !title ||
      this._sidebarConfig.new_items?.some((item) => item.title === title) ||
      Object.hasOwn(this.hass.panels || {}, title)
    )
      return;
    const config = {
      ...this._sidebarConfig,
      new_items: [
        ...(this._sidebarConfig.new_items || []),
        { title, icon: 'mdi:link', ...(this._newDestination.trim() ? { url_path: this._newDestination.trim() } : {}) },
      ],
    };
    this._sidebarConfig = moveItemToPlacement(config, title, this._newPlacement);
    this._dispatchConfig(this._sidebarConfig);
    this._creatingItem = false;
    this.selectItem(title);
  };

  private _renderBackButton(): TemplateResult {
    return html`<ha-button appearance="plain" class="back-to-list" @click=${this._backToList}
      ><ha-icon slot="start" icon="mdi:arrow-left"></ha-icon>Back to sidebar</ha-button
    >`;
  }

  private _rememberListPosition(): void {
    if (
      !this._selectedItemId &&
      this._selectedGroup === null &&
      this._selectedBottomGroup === null &&
      !this._creatingItem
    )
      this._listScroll = this._dialog.shadowRoot?.querySelector('.editor-canvas')?.scrollTop || 0;
  }

  private _focusDetail(): void {
    void this.updateComplete.then(() => {
      const canvas = this._dialog.shadowRoot?.querySelector('.editor-canvas');
      if (canvas) canvas.scrollTop = 0;
      this.shadowRoot?.querySelector<HTMLElement>('h2[tabindex]')?.focus();
    });
  }

  private _backToList = (): void => {
    this._selectedItemId = null;
    this._selectedGroup = null;
    this._selectedBottomGroup = null;
    this._creatingItem = false;
    this._dialog._dialogPreview?._hightlightItem(null);
    void this.updateComplete.then(() => {
      const canvas = this._dialog.shadowRoot?.querySelector('.editor-canvas');
      if (canvas) canvas.scrollTop = this._listScroll;
      this.shadowRoot?.querySelector<HTMLElement>('ha-textfield')?.focus();
    });
  };

  private _renderAllItems() {
    return html`
      <so-panel-all
        .hass=${this.hass}
        ._store=${this._store}
        ._sidebarConfig=${this._sidebarConfig}
        .singleScroll=${Boolean(this.workbenchMode)}
        @group-action=${this._handleGroupActionEvent}
        @navigate-section=${this._handleNavigateSection}
        @item-moved=${this._groupMoved}
      ></so-panel-all>
    `;
  }
  private _renderHiddenItems() {
    return html`<so-panel-visibility
      .hass=${this.hass}
      ._store=${this._store}
      ._sidebarConfig=${this._sidebarConfig}
    ></so-panel-visibility>`;
  }

  private _renderNotificationConfig() {
    const hassPanels = this.hass?.panels;
    const items = this._dialog._initCombiPanels;

    const options = items.map((panel) => {
      const panelName = getPanelTitleFromUrlPath(this.hass, panel);
      return { value: panel, label: panelName, icon: hassPanels[panel]?.icon || 'mdi:view-dashboard' };
    });

    // Filter out items that are already in the notification config
    const notifyConfig = collectNotificationSettings(this._sidebarConfig);
    const existingNotifications = Object.keys(notifyConfig);
    const itemToSelect = options.filter((item) => !existingNotifications.includes(item.value));

    const selector = {
      select: {
        multiple: false,
        custom_value: false,
        mode: 'dropdown',
        options: itemToSelect,
        sort: true,
        required: false,
      },
    };

    const selectedNotification = this._sidebarConfig.notification || {};

    const selected = options.filter((item) => Object.keys(selectedNotification).includes(item.value));

    const selectedEl = html`
      <div class="group-list">
        ${repeat(
          selected,
          (item) => item,
          (item) => {
            return html`
              <div class="group-item-row" style="padding-inline-start: 1rem">
                <div class="group-name" @click=${() => (this._selectedNotification = item.value)}>
                  <ha-icon icon=${item.icon}></ha-icon>
                  <div class="group-name-items">
                    ${item.label}
                    <span>${item.value}</span>
                  </div>
                </div>
                <div class="group-actions">
                  <ha-icon-button .label=${'Edit item'} @click=${() => (this._selectedNotification = item.value)}
                    ><ha-icon icon="mdi:pencil"></ha-icon
                  ></ha-icon-button>
                  <wa-divider orientation="vertical"></wa-divider>
                  <ha-icon-button
                    .label=${'Delete item'}
                    @click=${async () => {
                      const confirmDelete = await showConfirmDialog(
                        this,
                        `Are you sure you want to delete this notification? ${item.label}`,
                        'Delete'
                      );
                      if (!confirmDelete) return;
                      this._setNotificationSetting(item.value, undefined);
                    }}
                    ><ha-icon icon="mdi:trash-can-outline"></ha-icon
                  ></ha-icon-button>
                </div>
              </div>
            `;
          }
        )}
      </div>
    `;

    return this._selectedNotification === null
      ? html`
          <ha-selector
            .hass=${this.hass}
            .selector=${selector}
            .value=${this._selectedNotification ?? ''}
            .required=${false}
            .label=${'Select panel for configuration'}
            .placeholder=${'Select panel'}
            @value-changed=${(ev: CustomEvent) => {
              this._selectedNotification = ev.detail.value;
            }}
          ></ha-selector>
          ${selectedEl}
        `
      : this._renderNotifyConfig();
  }

  private _renderNotifyConfig() {
    if (!this._selectedNotification) return nothing;
    const key = this._selectedNotification;
    const panelName = getPanelTitleFromUrlPath(this.hass, key) || key;
    const notifyConfig = collectNotificationSettings(this._sidebarConfig);
    const notifyConfigValue = notifyConfig[key] || '';
    const headerBack = html`<div class="header-row ">
      <ha-icon-button .path=${mdiChevronLeft} @click=${() => (this._selectedNotification = null)}> </ha-icon-button>
      ${panelName.toUpperCase()}
      <ha-button
        appearance="plain"
        size="s"
        @click=${() => {
          this._selectedNotification = null;
        }}
        >Done</ha-button
      >
    </div>`;

    return html`
      ${headerBack}
      <ha-selector
        .hass=${this.hass}
        .value=${notifyConfigValue}
        .configValue=${key}
        .helper=${'Use Jinja template to configure the notification. Result can be icon or text.'}
        .selector=${{
          template: { preview: true },
        }}
        .required=${false}
        @value-changed=${this._handleNotifyConfigChange}
      ></ha-selector>
    `;
  }

  private _isGroupCollapsed(key: string): boolean {
    return this._sidebarConfig?.default_collapsed?.includes(key) ?? false;
  }

  private _isGroupPinned(key: string): boolean {
    return this._sidebarConfig?.pinned_groups?.hasOwnProperty(key) ?? false;
  }

  private _renderGroupActions(key: string, isUncategorized: boolean): TemplateResult {
    if (isUncategorized) {
      const uncategorized_items = this._sidebarConfig?.uncategorized_items ?? false;
      const uncategorizedAsGroup =
        (typeof uncategorized_items === 'boolean' && uncategorized_items === true) ||
        !isEmpty(this._sidebarConfig.custom_groups?.[PANEL_TYPE.UNCATEGORIZED_ITEMS]);

      const uncategorizedActions = [
        { title: 'Show in preview', action: 'preview-item', icon: 'mdi:information-outline' },
        { title: 'Include in group orders', action: 'uncategorized-as-group', icon: 'mdi:format-list-bulleted' },
      ];

      return html`<ha-dropdown @wa-select=${this._handleSubItemAction}>
        <ha-icon-button slot="trigger" .label=${`Actions for ${key}`} .path=${mdiDotsVertical}></ha-icon-button>

        ${uncategorizedActions.map(
          (action) => html`
            <ha-dropdown-item
              .value=${key}
              .data=${action}
              .type=${action.action === 'uncategorized-as-group' ? 'checkbox' : undefined}
              .checked=${action.action === 'uncategorized-as-group' ? uncategorizedAsGroup : undefined}
            >
              <ha-icon slot="icon" icon=${action.icon}></ha-icon>
              ${action.title}
            </ha-dropdown-item>
          `
        )}
      </ha-dropdown>`;
    }
    const isMobile = window.matchMedia('all and (max-width: 450px), all and (max-height: 500px)').matches;
    const actions = [
      { title: 'Edit items', action: 'edit-items', icon: 'mdi:pencil' },
      { title: 'Rename', action: 'rename', icon: 'mdi:alphabetical' },
      { title: 'Show in preview', action: 'preview-item', icon: 'mdi:information-outline' },
      { title: 'Collapse by default', action: 'collapsed-group', icon: 'mdi:eye-minus-outline' },
      { title: 'Add to pinned groups', action: 'pinned-group', icon: 'mdi:pin-outline' },
      { title: 'Delete', action: 'delete', icon: 'mdi:trash-can-outline' },
    ];

    const collapsed = this._isGroupCollapsed(key);
    const pinned = this._isGroupPinned(key);

    return html`
      ${!isMobile && !this.workbenchMode
        ? html`
            <ha-icon-button
              class="action-btn"
              .path=${mdiEyeOffOutline}
              ?is-selected=${collapsed}
              @click=${() => this._handleGroupAction('collapsed-group', key)}
            ></ha-icon-button>

            <wa-divider orientation="vertical"></wa-divider>

            <ha-icon-button
              class="action-btn"
              .path=${mdiPin}
              ?is-selected=${pinned}
              @click=${() => this._handleGroupAction('pinned-group', key)}
            ></ha-icon-button>

            <wa-divider orientation="vertical"></wa-divider>
          `
        : null}

      <ha-dropdown @wa-select=${this._handleSubItemAction}>
        <ha-icon-button slot="trigger" .label=${`Actions for ${key}`} .path=${mdiDotsVertical}></ha-icon-button>

        ${actions.map(
          (action) => html`
            ${action.action === 'delete' ? html`<wa-divider></wa-divider>` : nothing}
            <ha-dropdown-item
              .value=${key}
              .data=${action}
              .type=${action.action === 'collapsed-group' || action.action === 'pinned-group' ? 'checkbox' : undefined}
              .checked=${action.action === 'collapsed-group'
                ? collapsed
                : action.action === 'pinned-group'
                  ? pinned
                  : undefined}
              .variant=${action.action === 'delete' ? 'danger' : undefined}
            >
              <ha-icon slot="icon" icon=${action.icon}></ha-icon>
              ${action.title}
            </ha-dropdown-item>
          `
        )}
      </ha-dropdown>
    `;
  }

  private _renderCustomGroupRow(group: string, index: number, textTransform: string): TemplateResult {
    const key = group;
    const isUncategorized = key === PANEL_TYPE.UNCATEGORIZED_ITEMS;
    const itemCount = this._sidebarConfig.custom_groups![key].length;

    return html`
      <div class="group-item-row" data-group=${key} data-index=${index}>
        <div class="handle">
          <ha-icon-button .label=${`Drag ${key} group`} .path=${mdiDrag}></ha-icon-button>
        </div>

        <button class="group-name" @click=${() => this._handleGroupAction('edit-items', key, PANEL_AREA.CUSTOM_GROUPS)}>
          <ha-icon icon=${`mdi:numeric-${index + 1}-box`}></ha-icon>

          <div class="group-name-items" style="text-transform: ${textTransform}">
            ${key}
            <span>${itemCount} ${itemCount > 1 ? 'items' : 'item'}</span>
          </div>
        </button>

        <div class="group-actions">${this._renderGroupActions(key, isUncategorized)}</div>
        <ha-icon-button
          .label=${`Move ${key} up`}
          .path=${mdiChevronUp}
          .disabled=${index === 0}
          @click=${() => this._moveGroup(index, index - 1)}
        ></ha-icon-button>
        <ha-icon-button
          .label=${`Move ${key} down`}
          .path=${mdiChevronDown}
          .disabled=${index === Object.keys(this._sidebarConfig.custom_groups || {}).length - 1}
          @click=${() => this._moveGroup(index, index + 1)}
        ></ha-icon-button>
      </div>
    `;
  }

  private _renderCustomGroupList(): TemplateResult {
    const customGroupList = Object.keys(this._sidebarConfig.custom_groups || {});
    const textTransform = this._sidebarConfig?.text_transformation ?? 'capitalize';

    return html`
      ${!customGroupList.length
        ? html`<div>No custom groups found</div>`
        : html`
            <ha-sortable handle-selector=".handle" @item-moved=${this._groupMoved}>
              <div class="group-list" id="group-list">
                ${repeat(
                  customGroupList,
                  (group) => group,
                  (group, index) => this._renderCustomGroupRow(group, index, textTransform)
                )}
              </div>
              ${this._renderSpacer()}
            </ha-sortable>
          `}

      <div class="header-row flex-end">
        <ha-button appearance="plain" size="s" @click=${this._togglePromptNewGroup}> Add New Group </ha-button>
      </div>
    `;
  }

  private _handleSubItemAction(ev: CustomEvent): void {
    ev.stopPropagation();
    const subItem = (ev.detail?.item as any)?.data as any;
    const key = (ev.detail?.item as any)?.value as string;
    console.log('Sub item action:', subItem, key);
    this._handleGroupAction(subItem.action, key, PANEL_AREA.CUSTOM_GROUPS);
  }

  private _groupMoved(ev: CustomEvent): void {
    ev.stopPropagation();
    if (!this._sidebarConfig) return;
    const { oldIndex, newIndex } = ev.detail;
    console.log('Group moved:', oldIndex, newIndex);

    const updatedConfig = (updates: Partial<SidebarConfig>) => {
      this._sidebarConfig = {
        ...this._sidebarConfig,
        ...updates,
      };
      this._dispatchConfig(this._sidebarConfig);
    };

    const customGroups = Object.entries(this._sidebarConfig.custom_groups || {}).concat([]);
    const movedItem = customGroups.splice(oldIndex, 1)[0];
    customGroups.splice(newIndex, 0, movedItem);
    const newCustomGroups = Object.fromEntries(customGroups);
    console.log('Moved item:', movedItem[0], 'from index', oldIndex, 'to index', newIndex);

    updatedConfig({ custom_groups: newCustomGroups });
  }

  private _moveGroup(oldIndex: number, newIndex: number): void {
    if (newIndex < 0) return;
    this._groupMoved(new CustomEvent('item-moved', { detail: { oldIndex, newIndex } }));
  }

  private _handleNotifyConfigChange(ev: CustomEvent) {
    const configValue = (ev as any).target.configValue;
    const value = ev.detail.value;
    this._setNotificationSetting(configValue, value || undefined);
  }

  private _setNotificationSetting(panel: string, value: string | undefined): void {
    this._sidebarConfig = updateNotificationSetting(this._sidebarConfig, panel, value);
    this._dispatchConfig(this._sidebarConfig);
  }

  private _handleNavigateSection = (ev: CustomEvent) => {
    ev.stopPropagation();
    console.log('Navigate to the integrated custom item editor.');
    this._dialog.navigateWorkbench('items');
  };

  private _handleGroupActionEvent = async (event: CustomEvent): Promise<void> => {
    event.stopPropagation();
    const { action, key, type } = event.detail;
    console.log('Group action event received:', action, key, type);
    // if (type && type === PANEL_AREA.BOTTOM_PANELS) {
    //   this._selectedTab = PANEL_AREA.BOTTOM_PANELS;
    //   await nextRender();
    //   this._selectedBottom = key as BOTTOM_SECTION;
    //   return;
    // }
    this._handleGroupAction(action, key, type);
  };
  private _handleGroupAction = async (action: string, key: string, type?: PanelArea | string) => {
    // console.log('group action', action, key);

    const defaultCollapsed = [...(this._sidebarConfig?.default_collapsed || [])];
    const customGroups = { ...(this._sidebarConfig.custom_groups || {}) };
    const pinnedGroups = { ...(this._sidebarConfig.pinned_groups || {}) };

    const updateSidebarConfig = (updates: Partial<SidebarConfig>) => {
      this._sidebarConfig = {
        ...this._sidebarConfig,
        ...updates,
      };
      this._dispatchConfig(this._sidebarConfig);
      this.requestUpdate();
    };

    const switchArea = async (area: PanelArea, groupKey: string) => {
      const currentArea = this._selectedTab;
      const prevTab = this._prevTab;
      const toArea = area;
      if (currentArea !== prevTab && currentArea === toArea) {
        this._prevTab = currentArea; // Update prevTab to current area before switching
      }
      if (area === PANEL_AREA.CUSTOM_GROUPS) {
        if (this._selectedTab !== PANEL_AREA.CUSTOM_GROUPS) {
          this._selectedTab = PANEL_AREA.CUSTOM_GROUPS;
          await nextRender();
        }
        this._selectedGroup = groupKey;
        this._dialog._dialogPreview._toggleGroup(groupKey, 'show');
      } else if (area === PANEL_AREA.BOTTOM_PANELS) {
        if (this._selectedTab !== PANEL_AREA.BOTTOM_PANELS) {
          this._selectedTab = PANEL_AREA.BOTTOM_PANELS;
          await nextRender();
        }
        this._selectedBottom = groupKey as BOTTOM_SECTION;
        this._dialog._dialogPreview._toggleBottomPanel(groupKey as BOTTOM_SECTION);
      }
    };

    const updates: Partial<SidebarConfig> = {};

    switch (action) {
      case 'edit-items':
        if (type && (type === PANEL_AREA.BOTTOM_PANELS || type === PANEL_AREA.CUSTOM_GROUPS)) {
          await switchArea(type, key);
        }
        break;
      case 'rename':
        let newName = await showPromptDialog(this, 'Enter new group name', key, 'Rename');
        if (newName === null || newName === '') return;

        if (Object.keys(customGroups).includes(newName)) {
          await showAlertDialog(this, `${ALERT_MSG.NAME_EXISTS}`);
          return;
        }

        if (defaultCollapsed.includes(key)) {
          const updatedCollapsed = defaultCollapsed.filter((item) => item !== key);
          updatedCollapsed.push(newName);
          updates.default_collapsed = updatedCollapsed;
          console.log('item in collapsed, add renamed group to default collapsed', key, newName, updatedCollapsed);
        }
        const renameGroups = Object.fromEntries(
          Object.entries(customGroups).map(([groupKey, groupItems]) => [
            groupKey === key ? newName : groupKey,
            groupItems,
          ])
        );
        updates.custom_groups = renameGroups;
        if (Object.hasOwn(pinnedGroups, key)) {
          pinnedGroups[newName] = pinnedGroups[key];
          delete pinnedGroups[key];
          updates.pinned_groups = pinnedGroups;
        }
        const visibilityGroups = { ...(this._sidebarConfig.visibility_templates?.groups || {}) };
        if (Object.hasOwn(visibilityGroups, key)) {
          visibilityGroups[newName] = visibilityGroups[key];
          delete visibilityGroups[key];
          updates.visibility_templates = { ...this._sidebarConfig.visibility_templates, groups: visibilityGroups };
        }
        updateSidebarConfig(updates);
        if (this._selectedGroup === key) this._selectedGroup = newName;
        break;
      case 'collapsed-group':
        if (defaultCollapsed.includes(key)) {
          updates.default_collapsed = defaultCollapsed.filter((item) => item !== key);
        } else {
          updates.default_collapsed = [...defaultCollapsed, key];
        }
        updateSidebarConfig(updates);
        console.log('item is collapsed', this._sidebarConfig?.default_collapsed);
        break;
      case 'delete':
        const confirmDelete = await showConfirmDialog(
          this,
          `Are you sure you want to delete this group? ${key}`,
          'Delete'
        );
        if (!confirmDelete) return;
        this._removeGroupSettings(key, 'custom_groups');
        delete customGroups[key];
        updates.custom_groups = customGroups;
        updateSidebarConfig(updates);
        break;
      case 'pinned-group':
        if (pinnedGroups.hasOwnProperty(key)) {
          delete pinnedGroups[key];
        } else {
          pinnedGroups[key] = true;
        }
        updates.pinned_groups = pinnedGroups;
        updateSidebarConfig(updates);
        break;
      case 'preview':
        this._dialog.showPreview(key);
        break;
      case 'preview-item':
        this._dialog.showPreview(key);
        break;
      case 'uncategorized-as-group':
        const uncategorized_items = this._sidebarConfig?.uncategorized_items ?? false;
        if (
          (typeof uncategorized_items === 'boolean' && uncategorized_items === true) ||
          !isEmpty(customGroups[PANEL_TYPE.UNCATEGORIZED_ITEMS])
        ) {
          // delete the setting to uncategorized items to be treated as normal items
          updates.uncategorized_items = undefined;
          // delete the uncategorized group if exists to move items back to all items pool
          if (customGroups.hasOwnProperty(PANEL_TYPE.UNCATEGORIZED_ITEMS)) {
            delete customGroups[PANEL_TYPE.UNCATEGORIZED_ITEMS];
          }
          updates.custom_groups = customGroups;
        } else {
          const uncategorizedGroupItems = [...(this._dialog.ungroupedItems || [])];
          updates.custom_groups = {
            ...customGroups,
            [PANEL_TYPE.UNCATEGORIZED_ITEMS]: uncategorizedGroupItems,
          };
        }
        updateSidebarConfig(updates);
        break;
    }
  };

  private _renderEditGroup(): TemplateResult | typeof nothing {
    if (!this._selectedGroup) return nothing;
    const headerBack = html`<div class="header-row ">
      <ha-icon-button
        .label=${'Back to groups'}
        .path=${mdiChevronLeft}
        @click=${() => ((this._selectedGroup = null), (this._selectedTab = this._prevTab || PANEL_AREA.ALL_ITEMS))}
      >
      </ha-icon-button>
      ${this._selectedGroup.toLocaleUpperCase()}
      <ha-button appearance="plain" size="s" @click=${() => this._handleGroupAction('preview', this._selectedGroup!)}>
        PREVIEW
      </ha-button>
    </div>`;

    const selectorElement = this._renderPanelSelector(PANEL_AREA.CUSTOM_GROUPS, this._selectedGroup);

    return html` ${headerBack} ${selectorElement}`;
  }

  private _renderBottomItems() {
    if (this._selectedTab !== PANEL_AREA.BOTTOM_PANELS) return nothing;
    const bottomSections = BottomSectionKeys.map((key) => ({ value: key, label: CONFIG_AREA_LABELS[key] }));

    const sectionSelector = html` <ha-control-select
      .value=${this._selectedBottom}
      .options=${bottomSections}
      @value-changed=${(ev: CustomEvent) => {
        this._selectedBottom = ev.detail.value;
      }}
    ></ha-control-select>`;

    const sectionMap: Record<string, TemplateResult | typeof nothing> = {
      [BOTTOM_SECTION.BOTTOM_ITEMS]: this._renderPanelSelector(BOTTOM_SECTION.BOTTOM_ITEMS),
      [BOTTOM_SECTION.BOTTOM_GRID_ITEMS]: this._renderPanelSelector(BOTTOM_SECTION.BOTTOM_GRID_ITEMS),
      [BOTTOM_SECTION.BOTTOM_GROUPS]: this._renderBottomGroupsList(),
    };
    return html`
      ${sectionSelector}
      <div class="config-content">${sectionMap[this._selectedBottom]}</div>
    `;
  }

  private _renderBottomGroupsList(): TemplateResult {
    const bottomGroups = Object.keys(this._sidebarConfig.bottom_groups || {});
    const textTransform = this._sidebarConfig?.text_transformation ?? 'capitalize';

    return html`
      ${!bottomGroups.length
        ? html`<div>No bottom groups defined</div>`
        : html`
            <div class="group-list">
              ${repeat(
                bottomGroups,
                (group) => group,
                (group) => {
                  const items = this._sidebarConfig.bottom_groups?.[group] || [];
                  return html`
                    <div class="group-item-row">
                      <div class="group-name" @click=${() => this._editBottomGroup(group)}>
                        <ha-icon icon="mdi:folder-outline"></ha-icon>
                        <div class="group-name-items">
                          <span style="text-transform: ${textTransform}">${group}</span>
                          <span>${items.length} items</span>
                        </div>
                      </div>
                      <div class="group-actions">
                        <ha-icon-button
                          .path=${'M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z'}
                          @click=${() => this._deleteBottomGroup(group)}
                        ></ha-icon-button>
                      </div>
                    </div>
                  `;
                }
              )}
            </div>
          `}
      <div class="header-row flex-end">
        <ha-button appearance="plain" size="s" @click=${this._addBottomGroup}> Add New Group </ha-button>
      </div>
      ${this._selectedBottomGroup
        ? html`
            <div style="margin-top: 1rem;">
              ${this._renderPanelSelector(BOTTOM_SECTION.BOTTOM_GROUPS, this._selectedBottomGroup)}
            </div>
          `
        : nothing}
    `;
  }

  @state() private _selectedBottomGroup: string | null = null;

  private _editBottomGroup(group: string) {
    this._selectedBottomGroup = this._selectedBottomGroup === group ? null : group;
  }

  private async _addBottomGroup() {
    const bottomGroups = { ...(this._sidebarConfig.bottom_groups || {}) };
    const groupName = await showPromptDialog(this, 'Enter new group name', 'System', 'Create');
    if (groupName === null || groupName === '') return;
    if (Object.keys(bottomGroups).includes(groupName)) {
      await showAlertDialog(this, 'Group name already exists.');
      return;
    }
    bottomGroups[groupName] = [];
    this._sidebarConfig = { ...this._sidebarConfig, bottom_groups: bottomGroups };
    this._dispatchConfig(this._sidebarConfig);
    this._selectedBottomGroup = groupName;
    this.requestUpdate();
  }

  private async _deleteBottomGroup(group: string) {
    const confirmed = await showConfirmDialog(this, `Delete group "${group}"?`, 'Delete');
    if (!confirmed) return;
    const bottomGroups = { ...(this._sidebarConfig.bottom_groups || {}) };
    delete bottomGroups[group];
    this._sidebarConfig = {
      ...this._sidebarConfig,
      bottom_groups: bottomGroups,
    };
    if (!Object.keys(bottomGroups).length) delete this._sidebarConfig.bottom_groups;
    this._removeGroupSettings(group, 'bottom_groups');
    this._dispatchConfig(this._sidebarConfig);
    if (this._selectedBottomGroup === group) this._selectedBottomGroup = null;
    this.requestUpdate();
  }

  private _removeGroupSettings(group: string, section: 'custom_groups' | 'bottom_groups'): void {
    const otherSection = section === 'custom_groups' ? 'bottom_groups' : 'custom_groups';
    if (Object.hasOwn(this._sidebarConfig[otherSection] || {}, group)) return;
    const config = { ...this._sidebarConfig };
    if (config.default_collapsed) config.default_collapsed = config.default_collapsed.filter((name) => name !== group);
    if (config.pinned_groups) {
      config.pinned_groups = { ...config.pinned_groups };
      delete config.pinned_groups[group];
    }
    if (config.visibility_templates?.groups) {
      const groups = { ...config.visibility_templates.groups };
      delete groups[group];
      config.visibility_templates = { ...config.visibility_templates, groups };
    }
    this._sidebarConfig = config;
  }

  private _renderPanelSelector(configValue: string, customGroup?: string): TemplateResult {
    const uncategorizedActive = this._dialog._uncategorizedIsActive === true;
    const isUncategorizedGroup = customGroup === PANEL_TYPE.UNCATEGORIZED_ITEMS;
    const defaultPanel = getDefaultPanelUrlPath(this.hass);
    const currentItems = this._dialog._initCombiPanels.filter((item) => item !== defaultPanel);
    const pickedItems = uncategorizedActive
      ? this._dialog.pickedWithoutUncategorizedFromCustom
      : this._dialog.pickedItems;

    const selectedType = customGroup ? customGroup : configValue;

    const isBottomGroup = configValue === BOTTOM_SECTION.BOTTOM_GROUPS;
    const configItems = customGroup
      ? isBottomGroup
        ? this._sidebarConfig.bottom_groups?.[customGroup] || []
        : this._sidebarConfig.custom_groups![customGroup] || []
      : this._sidebarConfig[configValue as keyof SidebarConfig] || [];

    const selectedItems = Object.entries(configItems).map(([, item]) => item);

    const itemsToRemove = pickedItems.filter((item) => !selectedItems.includes(item));
    const itemsToChoose = currentItems.filter((item) => !itemsToRemove.includes(item));
    // console.log('itemsToChoose', itemsToChoose);
    const selector = this._createSelectorOptions(itemsToChoose);

    const renderItems = this._renderSelectedItems(configValue, customGroup, selectedType, selectedItems);
    const renderPinGroupForms = customGroup ? this._renderPinGroupForms(customGroup) : nothing;

    return html`
      ${!isUncategorizedGroup ? renderPinGroupForms : createAlert(ALERT_MSG.UNCATEGORIZED_GROUP_INFO)}
      <div id="items-preview-wrapper">
        <div class="items-container" ?hidden=${isUncategorizedGroup}>
          <div class="header-row flex-icon">
            <span>SELECT ITEMS</span>
          </div>
          <div class="selector-container">
            <ha-selector
              .hass=${this.hass}
              .selector=${selector}
              .value=${selectedItems}
              .label=${'Add item'}
              .configValue=${configValue}
              .customGroup=${customGroup}
              .required=${false}
              id="customSelector"
              @value-changed=${this._handleValueChange}
            >
            </ha-selector>
          </div>
          ${this._renderSpacer()}
        </div>
        <div
          class="preview-container"
          ?grid=${configValue === PANEL_TYPE.BOTTOM_GRID_ITEMS}
          ?hidden=${!selectedItems.length}
        >
          ${renderItems}
        </div>
      </div>
    `;
  }

  private _renderPinGroupForms(groupName: string): TemplateResult {
    const pinnedGroups = this._sidebarConfig?.pinned_groups || {};
    const isPinned = pinnedGroups.hasOwnProperty(groupName);
    const icon = typeof pinnedGroups[groupName] === 'object' ? pinnedGroups[groupName].icon : '';
    const itemData = {
      is_pinned: isPinned,
      icon: icon,
    };
    const schema = [
      {
        name: '',
        type: 'grid',
        schema: [
          {
            name: 'is_pinned',
            label: 'Pin this group',
            type: 'boolean',
            default: false,
          },
          {
            name: 'icon',
            label: 'Icon (optional)',
            disabled: !itemData.is_pinned,
            selector: { icon: {} },
          },
        ],
      },
    ] as const;
    return html`
      <ha-form
        .hass=${this.hass}
        .schema=${schema}
        .data=${itemData}
        .groupName=${groupName}
        .computeLabel=${(schemaItem: any) => {
          return schemaItem.label;
        }}
        @value-changed=${this._handlePinGroupChange}
      ></ha-form>
    `;
  }
  private _renderSelectedItems(
    configValue: string,
    customGroup: string | undefined,
    selectedType: string,
    selectedItems: string[]
  ): TemplateResult {
    const hassPanels = this.hass?.panels;
    const icon = (item: string) => {
      return this._dialog._newItemMap.get(item)?.icon || hassPanels[item]?.icon || '';
    };

    const selectedItemsArrayWithTitles = selectedItems.map((item) => {
      return {
        key: item,
        title:
          this.hass.localize(`panel.${hassPanels[item]?.title}`) ||
          hassPanels[item]?.title ||
          hassPanels[item]?.url_path ||
          item,
        icon: icon(item),
      };
    });

    const renderItem = (item: { key: string; title: string; icon: string }, index: number) => {
      return html`
        <a data-panel=${item.key} data-index=${index}>
          <div class="icon-item handle" ?grid-item=${selectedType === PANEL_TYPE.BOTTOM_GRID_ITEMS}>
            <ha-icon .icon=${item.icon}></ha-icon><span class="item-text">${item.title}</span>
          </div>
        </a>
      `;
    };
    const typeTitle = selectedType.replace(/_/g, ' ').toUpperCase();
    return html`
      <div class="header-row flex-icon">
        <span>GROUP: ${typeTitle} - ORDER </span>
        <ha-icon-button
          .label=${'Sort items alphabetically'}
          .path=${mdiSortAlphabeticalVariant}
          @click=${() => this._sortItems(selectedType, configValue)}
        >
        </ha-icon-button>
      </div>

      ${this._reloadPanelItems
        ? html`<ha-spinner .size=${'small'}></ha-spinner> `
        : html` <ha-sortable
            handle-selector=".handle"
            .configValue=${configValue}
            .customGroup=${customGroup}
            @item-moved=${this._itemMoved}
          >
            <div
              class="selected-items-preview"
              id="selected-items"
              ?grid=${selectedType === PANEL_TYPE.BOTTOM_GRID_ITEMS}
            >
              ${repeat(
                selectedItemsArrayWithTitles,
                (item) => item.key,
                (item, index) => {
                  return renderItem(item, index);
                }
              )}
            </div></ha-sortable
          >`}
    `;
  }

  private _itemMoved = (ev: CustomEvent): void => {
    ev.stopPropagation();
    if (!this._sidebarConfig) return;
    const { oldIndex, newIndex } = ev.detail;
    const configValue = (ev.currentTarget as HTMLElement & { configValue?: string }).configValue;
    const customGroup = (ev.currentTarget as HTMLElement & { customGroup?: string }).customGroup;
    const updateConfig = (updates: Partial<SidebarConfig>) => {
      this._sidebarConfig = {
        ...this._sidebarConfig,
        ...updates,
      };
      this._dispatchConfig(this._sidebarConfig);
    };

    switch (configValue) {
      case BOTTOM_SECTION.BOTTOM_GROUPS: {
          const groupName = customGroup;
          if (!groupName) return;
          const bottomGroups = { ...(this._sidebarConfig.bottom_groups || {}) };
          const items = [...(bottomGroups[groupName] || [])];
          items.splice(newIndex, 0, items.splice(oldIndex, 1)[0]);
          bottomGroups[groupName] = items;
          updateConfig({ bottom_groups: bottomGroups });
          break;
      }
      case BOTTOM_SECTION.BOTTOM_ITEMS:
      case BOTTOM_SECTION.BOTTOM_GRID_ITEMS: {
          const bottomSection = configValue as BOTTOM_SECTION.BOTTOM_ITEMS | BOTTOM_SECTION.BOTTOM_GRID_ITEMS;
          const items = [...(this._sidebarConfig[bottomSection] || [])];
          items.splice(newIndex, 0, items.splice(oldIndex, 1)[0]);
          updateConfig({ [bottomSection]: items });
        break;
      }
      case PANEL_AREA.CUSTOM_GROUPS: {
        const customGroups = { ...(this._sidebarConfig.custom_groups || {}) };
        const groupName = customGroup;
        if (groupName) {
          const groupItems = [...(customGroups[groupName] || [])].concat();
          console.log(groupName, groupItems);
          groupItems.splice(newIndex, 0, groupItems.splice(oldIndex, 1)[0]);
          customGroups[groupName] = groupItems;
          console.log(`New:`, groupName, groupItems);
          updateConfig({ custom_groups: customGroups });
        }
        break;
      }
    }
  };

  private _renderSpacer() {
    return html`<div style="flex: 1"></div>`;
  }

  private _sortItems(type: string, configValue: string = type) {
    const hassPanels = this.hass?.panels;
    const isFlatBottom = configValue === BOTTOM_SECTION.BOTTOM_ITEMS || configValue === BOTTOM_SECTION.BOTTOM_GRID_ITEMS;
    const selectedItems = configValue === BOTTOM_SECTION.BOTTOM_GROUPS
      ? this._sidebarConfig.bottom_groups?.[type] || []
      : isFlatBottom
        ? this._sidebarConfig[configValue as BOTTOM_SECTION.BOTTOM_ITEMS | BOTTOM_SECTION.BOTTOM_GRID_ITEMS] || []
        : this._sidebarConfig.custom_groups?.[type] || [];

    // Create a list of items with their titles
    const itemsWithTitles = selectedItems.map((item: string) => ({
      key: item,
      title:
        this.hass.localize(`panel.${hassPanels[item]?.title}`) ||
        hassPanels[item]?.title ||
        hassPanels[item]?.url_path ||
        item,
    }));

    // Sort in ascending order by title (case-insensitive)
    const ascendingSortedItems = [...itemsWithTitles].sort((a, b) => {
      const titleA = a.title.toUpperCase();
      const titleB = b.title.toUpperCase();
      return titleA.localeCompare(titleB); // Ascending order
    });

    // Check if the original list is already sorted in ascending order
    const isSortedAsc = itemsWithTitles.every((item, index) => item.key === ascendingSortedItems[index].key);

    let sortedItems: { key: string; title: string }[];
    if (isSortedAsc) {
      // If already sorted in ascending order, sort in descending order
      sortedItems = [...itemsWithTitles].sort((a, b) => {
        const titleA = a.title.toUpperCase();
        const titleB = b.title.toUpperCase();
        return titleB.localeCompare(titleA); // Descending order
      });
    } else {
      sortedItems = ascendingSortedItems;
    }

    // Get the sorted keys (original item keys)
    const sortedItemKeys = sortedItems.map((item) => item.key);

    const updates: Partial<SidebarConfig> = {};
    // Update the config with the new sorted keys
    if (isFlatBottom) {
      const bottomKey = configValue as BOTTOM_SECTION.BOTTOM_ITEMS | BOTTOM_SECTION.BOTTOM_GRID_ITEMS;
      let bottomItems = [...(this._sidebarConfig[bottomKey] || [])];
      bottomItems = sortedItemKeys;
      updates[bottomKey] = bottomItems;
    } else if (configValue === BOTTOM_SECTION.BOTTOM_GROUPS) {
      updates.bottom_groups = { ...this._sidebarConfig.bottom_groups, [type]: sortedItemKeys };
    } else {
      let customGroups = { ...(this._sidebarConfig.custom_groups || {}) };
      let group = [...(customGroups[type] || [])];
      group = sortedItemKeys;
      customGroups[type] = group;
      updates.custom_groups = customGroups;
    }

    if (Object.keys(updates).length > 0) {
      this._sidebarConfig = {
        ...this._sidebarConfig,
        ...updates,
      };
      console.log('items sorted');
      this._dispatchConfig(this._sidebarConfig);
    }
  }

  private _createSelectorOptions(items: string[], mode: string = 'list') {
    const defaultPanel = getDefaultPanelUrlPath(this.hass);
    const options = items.map((panel) => {
      const isDefault = panel === defaultPanel;
      const panelName = getPanelTitleFromUrlPath(this.hass, panel) || panel;
      return { value: panel, label: panelName + (isDefault ? ' (default)' : '') };
    });

    // options.sort((a, b) => a.label.localeCompare(b.label));

    const selector = {
      select: {
        multiple: true,
        mode: mode,
        options: options,
        sort: true,
        reorder: true,
      },
    };
    return selector;
  }

  private _togglePromptNewGroup = async () => {
    const customGroups = { ...(this._sidebarConfig.custom_groups || {}) };
    const alreadyExist = (nameCompare: string) => {
      nameCompare = nameCompare.trim().toLowerCase();
      return Object.keys(customGroups)
        .map((e) => e.trim().toLowerCase())
        .includes(nameCompare);
    };
    // const groupName = prompt('Enter new group name', 'Some Group Name');
    const groupName = await showPromptDialog(this, 'Enter new group name', 'Some Group Name', 'Create');
    if (groupName === null) return;

    if (alreadyExist(groupName)) {
      await showAlertDialog(this, 'Group name already exists. Please choose a different one.');
      return;
    }

    customGroups[groupName] = [];
    this._sidebarConfig = {
      ...this._sidebarConfig,
      custom_groups: customGroups,
    };

    this._dispatchConfig(this._sidebarConfig);
    this.requestUpdate();
  };

  private _handleValueChange(ev: any) {
    ev.stopPropagation();
    const configValue = ev.target.configValue;
    const customGroup = ev.target.customGroup;
    const value = ev.detail.value;
    const uncategorizedActive = this._dialog._uncategorizedIsActive === true;
    const currentConfig = { ...(this._sidebarConfig || {}) };
    // console.log('configValue', configValue, 'value', value);
    const updates: Partial<SidebarConfig> = {};
    if ([BOTTOM_SECTION.BOTTOM_ITEMS, BOTTOM_SECTION.BOTTOM_GRID_ITEMS].includes(configValue)) {
      const bottom = configValue as BOTTOM_SECTION.BOTTOM_ITEMS | BOTTOM_SECTION.BOTTOM_GRID_ITEMS;
      const buttomItems = [...(currentConfig[bottom] || [])];
      const isAddedItems = value.filter((item: string) => !buttomItems.includes(item));
      console.log('isAddedItems', isAddedItems);
      let bottomPanels = [...(this._sidebarConfig[bottom] || [])];
      if (uncategorizedActive && isAddedItems.length > 0) {
        let uncategorizedGroupItems = [...(currentConfig.custom_groups?.[PANEL_TYPE.UNCATEGORIZED_ITEMS] || [])];
        uncategorizedGroupItems = uncategorizedGroupItems.filter((item) => !isAddedItems.includes(item));
        updates.custom_groups = {
          ...(this._sidebarConfig.custom_groups || {}),
          [PANEL_TYPE.UNCATEGORIZED_ITEMS]: uncategorizedGroupItems,
        };
      }
      bottomPanels = value;
      updates[bottom] = bottomPanels;
    } else if (configValue === BOTTOM_SECTION.BOTTOM_GROUPS) {
      const key = customGroup;
      const bottomGroups = { ...(this._sidebarConfig.bottom_groups || {}) };
      bottomGroups[key] = value;
      updates.bottom_groups = bottomGroups;
    } else if (configValue === PANEL_AREA.CUSTOM_GROUPS) {
      const key = customGroup;
      const oldGroupItems = [...(currentConfig.custom_groups?.[key] || [])];
      console.log('oldGroupItems', oldGroupItems);
      const newGroupItems = value;
      const isAddedItems = newGroupItems.filter((item: string) => !oldGroupItems.includes(item));
      console.log('isAddedItems', isAddedItems);

      let customGroups = { ...(this._sidebarConfig.custom_groups || {}) };
      let groupItems = [...(customGroups[key] || [])];
      if (uncategorizedActive && isAddedItems.length > 0) {
        let uncategorizedGroupItems = [...(customGroups[PANEL_TYPE.UNCATEGORIZED_ITEMS] || [])];
        uncategorizedGroupItems = uncategorizedGroupItems.filter((item) => !isAddedItems.includes(item));
        customGroups[PANEL_TYPE.UNCATEGORIZED_ITEMS] = uncategorizedGroupItems;
      }
      groupItems = value;
      customGroups[key] = groupItems;
      updates.custom_groups = customGroups;
    }

    if (Object.keys(updates).length > 0) {
      this._sidebarConfig = {
        ...this._sidebarConfig,
        ...updates,
      };
      console.log('updates', updates);
    }
    this._dispatchConfig(this._sidebarConfig);
    this.requestUpdate();
  }

  private _handlePinGroupChange = (ev: CustomEvent) => {
    ev.stopPropagation();
    const groupName = (ev as any).target.groupName;
    const value = ev.detail.value;
    console.log('Pin group change', groupName, value);
    const pinnedGroups = { ...(this._sidebarConfig?.pinned_groups || {}) };
    if (value.is_pinned) {
      if (value.icon) {
        pinnedGroups[groupName] = { icon: value.icon };
      } else {
        pinnedGroups[groupName] = true;
      }
    } else {
      delete pinnedGroups[groupName];
    }

    this._sidebarConfig = {
      ...this._sidebarConfig,
      pinned_groups: pinnedGroups,
    };
    this._dispatchConfig(this._sidebarConfig);
  };

  private _dispatchConfig(config: SidebarConfig) {
    const event = new CustomEvent('sidebar-changed', { detail: config, bubbles: true, composed: true });
    this.dispatchEvent(event);
  }

  public clickedPanelInPreview(panel: string, group?: string | null): void {
    if (this.workbenchMode === 'layout') {
      this.selectItem(panel);
      return;
    }
    console.log('Clicked panel in preview:', panel, group);
    if (group) {
      if (group === BOTTOM_SECTION.BOTTOM_GRID_ITEMS || group === BOTTOM_SECTION.BOTTOM_ITEMS) {
        this._selectedTab = PANEL_AREA.BOTTOM_PANELS;
        this._selectedGroup = null;
        this._selectedBottom =
          group === BOTTOM_SECTION.BOTTOM_GRID_ITEMS ? BOTTOM_SECTION.BOTTOM_GRID_ITEMS : BOTTOM_SECTION.BOTTOM_ITEMS;
      } else if (Object.hasOwn(this._sidebarConfig.bottom_groups || {}, group)) {
        this._selectedTab = PANEL_AREA.BOTTOM_PANELS;
        this._selectedGroup = null;
        this._selectedBottom = BOTTOM_SECTION.BOTTOM_GROUPS;
        this._selectedBottomGroup = group;
      } else {
        this._selectedTab = PANEL_AREA.CUSTOM_GROUPS;
        this._selectedGroup = group;
      }
    }
  }

  static get styles(): CSSResultGroup {
    return [
      super.styles,
      css`
        :host {
          scrollbar-width: thin;
          scrollbar-color: rgba(0, 0, 0, 0.2) transparent;
        }
        :host([workbench-mode]) .config-content {
          gap: 0;
          margin-top: 0;
          min-height: 0;
        }
        :host([workbench-mode]) .selected-items-preview,
        :host([workbench-mode]) .selector-container {
          height: auto;
          max-height: none;
          overflow: visible;
        }

        button {
          font: inherit;
          color: var(--primary-text-color);
          background: transparent;
          border: 0;
          cursor: pointer;
          text-align: start;
        }
        button:focus-visible,
        select:focus-visible {
          outline: 2px solid var(--primary-color);
          outline-offset: 2px;
        }
        h2[tabindex]:focus {
          outline: none;
        }
        .check-label {
          display: flex;
          align-items: center;
          gap: 8px;
          min-height: 44px;
        }
        .check-label input { width: 20px; height: 20px; accent-color: var(--primary-color); }
        .organizer-toolbar {
          display: grid;
          gap: 8px;
        }
        .organizer-toolbar ha-textfield {
          width: 100%;
        }
        .organizer-add-actions {
          display: flex;
          gap: 8px;
          margin: 12px 0;
        }
        .organizer-group {
          border-block: 1px solid var(--divider-color);
          margin-block: 8px;
        }
        .organizer-group-heading,
        .organizer-item {
          align-items: center;
          display: flex;
          min-width: 0;
          --mdc-icon-button-size: 40px;
        }
        .organizer-group-heading {
          background: var(--secondary-background-color);
        }
        .group-open {
          display: grid;
          flex: 1;
          gap: 3px;
          min-height: 56px;
          padding: 8px 10px;
          min-width: 0;
        }
        .group-open small,
        .item-open small,
        .field-help,
        .organizer-extra p {
          color: var(--secondary-text-color);
          font-size: 0.8rem;
          line-height: 1.4;
        }
        .organizer-group-items {
          padding-inline-start: 12px;
        }
        .organizer-item + .organizer-item {
          border-block-start: 1px solid var(--divider-color);
        }
        .item-open {
          display: flex;
          align-items: center;
          flex: 1;
          gap: 12px;
          min-height: 58px;
          min-width: 0;
          padding: 8px 10px;
        }
        .item-open > span {
          display: grid;
          gap: 3px;
          min-width: 0;
        }
        .item-open strong {
          font-weight: 400;
        }
        .item-open small,
        .group-open strong {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .item-open ha-icon {
          flex-shrink: 0;
          color: var(--secondary-text-color);
        }
        .item-open:hover,
        .group-open:hover,
        .empty-group:hover {
          background: var(--secondary-background-color);
        }
        .flat-heading {
          font-size: 0.9rem;
          margin: 0;
          padding: 12px;
        }
        .empty-group {
          min-height: 48px;
          padding: 12px;
          color: var(--primary-color);
          width: 100%;
        }
        .detail-heading {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: space-between;
        }
        .detail-heading h2 {
          font-size: 1.2rem;
          margin: 12px 0;
        }
        .placement-field {
          display: grid;
          gap: 6px;
          margin: 12px 0;
        }
        .placement-field span {
          font-size: 0.85rem;
          color: var(--secondary-text-color);
        }
        .placement-field select {
          appearance: auto;
          width: 100%;
          box-sizing: border-box;
          background: var(--secondary-background-color);
          color: var(--primary-text-color);
          border: 0;
          border-bottom: 1px solid var(--secondary-text-color);
          border-radius: 4px 4px 0 0;
          font: inherit;
          min-height: 48px;
          padding: 10px;
        }
        .item-order-actions {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-block: 14px;
        }
        .item-order-actions > span {
          flex-basis: 100%;
          color: var(--secondary-text-color);
          font-size: 0.85rem;
        }
        .organizer-extra {
          border-block-start: 1px solid var(--divider-color);
          margin-block: 18px;
          padding-block-start: 8px;
        }
        .organizer-extra summary {
          cursor: pointer;
          min-height: 44px;
          display: flex;
          align-items: center;
          color: var(--primary-color);
        }
        .organizer-extra summary::before {
          content: '▸';
          margin-inline-end: 8px;
        }
        .organizer-extra[open] summary::before {
          content: '▾';
        }
        .organizer-extra ha-selector {
          display: block;
          margin-block: 12px;
        }
        .group-editor-items {
          margin-block: 14px;
        }
        .back-to-list {
          margin-inline-start: -10px;
        }
        :host([workbench-mode='layout']) > ha-textfield {
          width: 100%;
          display: block;
          margin-block: 16px;
        }
        @media (max-width: 600px) {
          .organizer-item,
          .organizer-group-heading {
            --mdc-icon-button-size: 44px;
          }
          .organizer-group-items {
            padding-inline-start: 0;
          }
          .group-editor-items .item-open {
            gap: 6px;
            padding-inline: 0;
          }
        }
        .rules-layout {
          display: grid;
          gap: 28px;
        }
        .layout-workbench,
        .layout-section {
          display: grid;
          gap: 18px;
        }
        .layout-workbench {
          gap: 28px;
        }
        .layout-section + .layout-section {
          border-block-start: 1px solid var(--divider-color);
          padding-block-start: 22px;
        }
        .layout-heading h2,
        .layout-heading p {
          margin: 0;
        }
        .layout-heading h2 {
          font-size: 1.05rem;
        }
        .layout-heading p {
          color: var(--secondary-text-color);
          font-size: 0.9rem;
          line-height: 1.4;
          margin-top: 4px;
        }
        .layout-detail {
          border-block-start: 1px solid var(--divider-color);
          padding-block-start: 8px;
        }
        .layout-detail summary {
          align-items: center;
          cursor: pointer;
          display: flex;
          min-height: 52px;
        }
        .layout-detail summary span {
          display: grid;
          gap: 3px;
        }
        .layout-detail summary small {
          color: var(--secondary-text-color);
          font-size: 0.82rem;
          font-weight: 400;
        }
        .layout-detail[open] summary {
          margin-block-end: 12px;
        }
        .rule-section {
          border-block-start: 1px solid var(--divider-color);
          display: grid;
          gap: 16px;
          padding-block-start: 22px;
        }
        .rule-heading h2,
        .rule-heading p {
          margin: 0;
        }
        .rule-heading h2 {
          font-size: 1.05rem;
        }
        .rule-heading p {
          color: var(--secondary-text-color);
          font-size: 0.9rem;
          line-height: 1.4;
          margin-top: 4px;
        }
        .groups-menu-header {
          top: 0;
          z-index: 10;
          background-color: var(--mdc-theme-surface);
          /* height: 48px; */
          position: sticky;
          display: block;
        }

        .selected-items-preview {
          display: flex;
          flex-direction: column;
          height: 100%;
          width: 100%;
          overflow-y: auto;
          scrollbar-color: var(--scrollbar-thumb-color) transparent;
          scrollbar-width: thin;
        }
        .selected-items-preview[grid] {
          display: grid;
          grid-template-columns: repeat(auto-fit, 25%);
          /* gap: 8px; */
          align-items: center;
          /* justify-content: center; */
          /* align-content: center; */
          overflow: hidden;
        }
        .selected-items-preview[grid] a {
          width: inherit;
        }

        a {
          text-decoration: none;
          color: var(--sidebar-text-color);
          font-weight: 500;
          font-size: 14px;
          position: relative;
          display: block;
          outline: 0;
          border-radius: 4px;
          /* width: 248px; */
          cursor: pointer;
        }
        a:hover > .icon-item {
          background-color: var(--secondary-background-color);
        }
        .icon-item {
          box-sizing: border-box;
          margin: 4px;
          padding-left: 12px;
          padding-inline-start: 12px;
          padding-inline-end: initial;
          border-radius: 4px;
          display: flex;
          min-height: 40px;
          align-items: center;
          padding: 0 16px;
        }
        .icon-item > ha-icon {
          width: 56px;
          color: var(--sidebar-icon-color);
        }
        .icon-item span.item-text {
          display: block;
          max-width: calc(100% - 56px);
        }
        .icon-item[grid-item] {
          /* text-align: center; */
          display: flex;
          width: 100%;
          margin: 8px auto;
          padding: 0;
          max-height: 80px;
          flex-direction: column;
        }
        .icon-item[grid-item] ha-icon {
          /* width: 40px; */
          height: 40px;
          /* margin-bottom: 4px; */
          flex: 0 1 auto;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .icon-item[grid-item] span.item-text {
          display: block;
          white-space: nowrap;
          flex: 1 1 auto;
          text-overflow: ellipsis;
          overflow: clip;
          max-width: 100%;
        }
        ha-icon-button.action-btn {
          opacity: 0.3;
          color: var(--disabled-text-color);
        }
        ha-icon-button.action-btn:hover {
          opacity: 1;
          color: var(--sidebar-text-color);
        }
        ha-icon-button.action-btn[is-selected] {
          color: var(--ha-color-on-primary-normal, var(--primary-color)) !important;
          opacity: 1 !important;
        }
      `,
    ];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sidebar-dialog-groups': SidebarDialogPanels;
  }
  interface HASSDomEvents {
    'group-action': { action: string; key: string; type?: string };
    'navigate-section': { section: ConfigSectionType | string };
  }
}
