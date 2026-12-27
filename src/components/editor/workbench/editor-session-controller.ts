import type { ConfigSource } from '../../../config';
import type { SidebarConfig } from '../../../types';
import type {
  ChangeSummaryEntry,
  EditorDraftEnvelope,
  SessionSnapshot,
  ValidationIssue,
  WorkbenchRoute,
} from './types';

import YAML from 'yaml';

import { configFingerprint } from '../../../config/fingerprint';
import { buildChangeSummary } from './change-summary';
import { EditorDraftStorage } from './draft-storage';
import { validateStructuredConfig } from './validation';
import { YamlConfigDocument } from './yaml-config-document';

// Visual controls can spell the same visibility with different defaults or list order.
const visualFingerprint = (config: SidebarConfig): string =>
  configFingerprint({
    ...config,
    hidden_items: [...(config.hidden_items ?? [])].sort(),
    new_items: config.new_items?.map((item) => ({ show_in_sidebar: true, ...item })),
  });

export interface EditorSessionOptions {
  userId: string;
  source: ConfigSource;
  target: string;
  baselineRevision?: string | null;
  rawYaml?: string;
  config: SidebarConfig;
  activeRoute?: WorkbenchRoute;
  draftStorage?: EditorDraftStorage;
  draftDebounceMs?: number;
  onChange?: (snapshot: SessionSnapshot) => void;
}

export type DraftState =
  | { state: 'none' }
  | { state: 'matching'; draft: EditorDraftEnvelope }
  | { state: 'stale'; draft: EditorDraftEnvelope };

/** The single editing authority shared by visual and YAML workbench routes. */
export class EditorSessionController {
  public readonly userId: string;
  public source: ConfigSource;
  public target: string;
  public baselineRevision: string | null;
  public baselineRawYaml: string;
  public rawYaml: string;
  public config: SidebarConfig;
  public issues: ValidationIssue[] = [];
  public activeRoute: WorkbenchRoute;
  public yamlValid = true;

  private baselineConfig: SidebarConfig;
  private visualStart?: { config: SidebarConfig; rawYaml: string };
  private document: YamlConfigDocument;
  private readonly drafts: EditorDraftStorage;
  private readonly draftDebounceMs: number;
  private readonly onChange?: (snapshot: SessionSnapshot) => void;
  private draftTimer?: ReturnType<typeof setTimeout>;
  private draftSuppressed = false;
  private draftWritten = false;

  public constructor(options: EditorSessionOptions) {
    this.userId = options.userId;
    this.source = options.source;
    this.target = options.target;
    this.baselineRevision = options.baselineRevision ?? null;
    this.config = structuredClone(options.config);
    this.baselineConfig = structuredClone(options.config);
    this.rawYaml = options.rawYaml?.trim() ? options.rawYaml : YAML.stringify(options.config);
    this.baselineRawYaml = this.rawYaml;
    this.activeRoute = options.activeRoute || 'organize';
    this.document = YamlConfigDocument.parse(this.rawYaml);
    this.drafts = options.draftStorage || new EditorDraftStorage();
    this.draftDebounceMs = options.draftDebounceMs ?? 500;
    this.onChange = options.onChange;
    this.revalidate();
  }

  public get dirty(): boolean {
    return this.rawYaml !== this.baselineRawYaml || JSON.stringify(this.config) !== JSON.stringify(this.baselineConfig);
  }

  public get snapshot(): SessionSnapshot {
    return {
      source: this.source,
      target: this.target,
      baselineRevision: this.baselineRevision,
      baselineRawYaml: this.baselineRawYaml,
      rawYaml: this.rawYaml,
      config: structuredClone(this.config),
      issues: [...this.issues],
      dirty: this.dirty,
      activeRoute: this.activeRoute,
      yamlValid: this.yamlValid,
    };
  }

  public changes(labels: ReadonlyMap<string, string>): ChangeSummaryEntry[] {
    return buildChangeSummary(this.baselineConfig, this.config, labels);
  }

  public setRoute(route: WorkbenchRoute): void {
    this.activeRoute = route;
    this.changed();
  }

  public setRawYaml(rawYaml: string): void {
    this.visualStart = undefined;
    this.rawYaml = rawYaml;
    this.document = YamlConfigDocument.parse(rawYaml);
    this.revalidate();
    const parsed = this.document.toConfig();
    if (parsed && this.yamlValid) this.config = parsed;
    this.changed();
  }

  public setConfig(config: SidebarConfig): void {
    if (!this.yamlValid) {
      // Keep invalid source exactly as typed. Visual controls intentionally edit
      // the last valid snapshot only after the user repairs the YAML.
      return;
    }
    // Return to the exact pre-edit document, including comments and manual YAML changes.
    this.visualStart ??= { config: this.config, rawYaml: this.rawYaml };
    if (visualFingerprint(config) === visualFingerprint(this.visualStart.config)) {
      this.rawYaml = this.visualStart.rawYaml;
      this.config = this.visualStart.config;
      this.document = YamlConfigDocument.parse(this.rawYaml);
      this.visualStart = undefined;
    } else {
      this.document.patchConfig(config);
      this.rawYaml = this.document.toString();
      this.config = structuredClone(config);
    }
    this.revalidate();
    this.changed();
  }

  public formatYaml(): void {
    this.visualStart = undefined;
    this.rawYaml = this.document.format();
    this.document = YamlConfigDocument.parse(this.rawYaml);
    this.revalidate();
    this.changed();
  }

  public draftState(): DraftState {
    const draft = this.drafts.read(this.userId, this.source, this.target);
    if (!draft) return { state: 'none' };
    if (draft.baselineRevision !== this.baselineRevision) return { state: 'stale', draft };
    return { state: 'matching', draft };
  }

  public resumeDraft(draft: EditorDraftEnvelope): void {
    if (draft.userId !== this.userId || draft.source !== this.source || draft.target !== this.target) {
      throw new Error('Draft does not belong to this editing target.');
    }
    this.activeRoute = draft.activeRoute;
    this.draftWritten = true;
    this.setRawYaml(draft.rawYaml);
  }

  public discardDraft(): void {
    clearTimeout(this.draftTimer);
    this.draftTimer = undefined;
    this.drafts.clear(this.userId, this.source, this.target);
    this.draftSuppressed = true;
  }

  public markApplied(rawYaml: string, config: SidebarConfig, revision?: string | null): void {
    this.visualStart = undefined;
    this.rawYaml = rawYaml;
    this.baselineRawYaml = rawYaml;
    this.config = structuredClone(config);
    this.baselineConfig = structuredClone(config);
    this.baselineRevision = revision ?? this.baselineRevision;
    this.document = YamlConfigDocument.parse(rawYaml);
    this.revalidate();
    this.discardDraft();
    this.onChange?.(this.snapshot);
  }

  /** Update only the published baseline; edits made during a save stay recoverable. */
  public acknowledgePublished(rawYaml: string, config: SidebarConfig, revision?: string | null): void {
    this.visualStart = undefined;
    this.baselineRawYaml = rawYaml;
    this.baselineConfig = structuredClone(config);
    this.baselineRevision = revision ?? this.baselineRevision;
    if (this.dirty) {
      this.draftSuppressed = false;
      clearTimeout(this.draftTimer);
      this.draftTimer = undefined;
      this.writeDraft();
    } else {
      this.discardDraft();
    }
    this.onChange?.(this.snapshot);
  }

  public destroy(): void {
    clearTimeout(this.draftTimer);
    if (this.dirty && !this.draftSuppressed) this.writeDraft();
  }

  private revalidate(): void {
    this.yamlValid = this.document.valid && this.document.toConfig() !== undefined;
    this.issues = this.document.syntaxIssues();
    const parsed = this.document.toConfig();
    if (!parsed && this.document.valid) {
      this.issues.push({
        severity: 'error',
        code: 'yaml.root_type',
        message: 'YAML must parse to an object/dictionary.',
        path: [],
        route: 'yaml',
      });
    } else if (parsed) {
      this.issues.push(
        ...validateStructuredConfig(parsed).map((issue) => ({
          ...issue,
          ...this.document.positionForPath(issue.path),
        }))
      );
    }
    if (this.issues.some((issue) => issue.code === 'schema.invalid_value')) this.yamlValid = false;
  }

  private changed(): void {
    this.draftSuppressed = false;
    this.scheduleDraft();
    this.onChange?.(this.snapshot);
  }

  private scheduleDraft(): void {
    clearTimeout(this.draftTimer);
    if (!this.dirty) {
      if (this.draftWritten) this.drafts.clear(this.userId, this.source, this.target);
      return;
    }
    this.draftTimer = setTimeout(() => {
      this.draftTimer = undefined;
      this.writeDraft();
    }, this.draftDebounceMs);
  }

  private writeDraft(): void {
    this.draftWritten = true;
    this.drafts.write({
      version: 1,
      userId: this.userId,
      source: this.source,
      target: this.target,
      rawYaml: this.rawYaml,
      baselineRevision: this.baselineRevision,
      activeRoute: this.activeRoute,
      timestamp: Date.now(),
    });
  }
}
