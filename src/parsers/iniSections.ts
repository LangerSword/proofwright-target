export function parseIni(text: string): Record<string, Record<string, string>> {
  const sections: Record<string, Record<string, string>> = {};
  let current = 'default';
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (line.length === 0 || line.startsWith(';') || line.startsWith('#')) continue;
    if (line.startsWith('[') && line.endsWith(']')) {
      current = line.slice(1, -1).trim();
      sections[current] = sections[current] ?? {};
      continue;
    }
    const eq = line.indexOf('=');
    if (eq <= 0) continue;
    sections[current] = sections[current] ?? {};
    sections[current][line.slice(0, eq).trim()] = line.slice(eq + 1).trim();
  }
  return sections;
}

export function iniSectionNames(text: string): string[] {
  return Object.keys(parseIni(text));
}

export function iniValue(text: string, section: string, key: string): string | null {
  const parsed = parseIni(text);
  const bucket = parsed[section];
  if (bucket === undefined) {
    return null;
  }
  return bucket[key] ?? null;
}

export function serializeIni(entries: Array<[string, string]>): string {
  if (entries.length === 0) return '';
  return entries.map(([key, value]) => `${key} = ${value}`).join('\n');
}
