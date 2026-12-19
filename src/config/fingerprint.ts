const normalize = (value: unknown, ordered = false): unknown => {
  if (Array.isArray(value)) return value.map((item) => normalize(item));
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .sort(([left], [right]) => (ordered ? 0 : left.localeCompare(right)))
        .map(([key, item]) => [key, normalize(item, key === 'custom_groups' || key === 'bottom_groups')])
    );
  }
  return value;
};

export const configFingerprint = (value: unknown): string => JSON.stringify(normalize(value));

export const isConfigDraftDirty = (
  baseline: unknown,
  current: unknown,
  baselineRawYaml: string,
  currentRawYaml: string,
  usesServerYaml: boolean
): boolean =>
  configFingerprint(baseline) !== configFingerprint(current) || (usesServerYaml && baselineRawYaml !== currentRawYaml);
