export function encodeQueryParam(value: string): string {
  return encodeURIComponent(value.trim());
}

export function parseQueryString(query: string): Record<string, string> {
  const result: Record<string, string> = {};
  const source = query.startsWith('?') ? query.slice(1) : query;
  if (source.length === 0) return result;
  for (const pair of source.split('&')) {
    if (pair.length === 0) continue;
    const [rawKey, rawValue = ''] = pair.split('=');
    const key = decodeURIComponent(rawKey.replace(/\+/g, ' '));
    if (key.length === 0) continue;
    result[key] = decodeURIComponent(rawValue.replace(/\+/g, ' '));
  }
  return result;
}

export function getQueryParam(query: string, name: string, fallback = ''): string {
  const parsed = parseQueryString(query);
  const value = parsed[name];
  if (value === undefined || value.length === 0) return fallback;
  return value;
}

export function buildQueryString(params: Record<string, string | number | boolean>): string {
  return Object.entries(params)
    .map(([key, value]) => `${encodeQueryParam(key)}=${encodeQueryParam(String(value))}`)
    .join('&');
}
