export function parseKeyValue(text: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const pair of text.split(';')) {
    const trimmed = pair.trim();
    if (trimmed.length === 0) continue;
    const colon = trimmed.indexOf(':');
    if (colon <= 0) continue;
    result[trimmed.slice(0, colon).trim().toLowerCase()] = trimmed.slice(colon + 1).trim();
  }
  return result;
}

export function keyValueCount(text: string): number {
  return Object.keys(parseKeyValue(text)).length;
}

export function getKeyValue(text: string, key: string, fallback = ''): string | null {
  const parsed = parseKeyValue(text);
  const value = parsed[key.toLowerCase()];
  if (value === undefined) return fallback.length > 0 ? fallback : null;
  return value;
}

export function serializePair(key: string, value: string): string {
  const safeKey = key.trim().toLowerCase();
  if (safeKey.length === 0 || safeKey.includes(' ')) return '';
  return `${safeKey}: ${value.trim()}`;
}

export function hasKeyValue(text: string, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(parseKeyValue(text), key.toLowerCase());
}
