export function parseEnvLines(text: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (line.length === 0 || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
    result[key] = value;
  }
  return result;
}

export function formatEnvLine(key: string, value: string): string {
  if (/\s/.test(value)) return `${key}="${value}"`;
  if (value.length === 0) return `${key}=`;
  return `${key}=${value}`;
}

export function envValueOrDefault(text: string, key: string, fallback: string): string {
  const parsed = parseEnvLines(text);
  const value = parsed[key];
  if (value === undefined || value.length === 0) {
    return fallback;
  }
  return value;
}

export function hasEnvKey(text: string, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(parseEnvLines(text), key);
}
