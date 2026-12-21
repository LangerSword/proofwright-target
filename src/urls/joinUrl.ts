export function joinUrl(base: string, path: string): string {
  const left = base.replace(/\/+$/, '');
  const right = path.replace(/^\/+/, '');
  if (left.length === 0) return `/${right}`;
  if (right.length === 0) return left;
  return `${left}/${right}`;
}

export function joinUrlSegments(segments: string[]): string {
  const parts = segments.map((segment) => segment.replace(/^\/+|\/+$/g, '')).filter((s) => s.length > 0);
  return `/${parts.join('/')}`;
}

export function isAbsoluteUrl(value: string): boolean {
  return value.startsWith('http://') || value.startsWith('https://');
}

export function ensureHttps(value: string): string {
  if (value.startsWith('https://')) return value;
  if (value.startsWith('http://')) return `https://${value.slice(7)}`;
  return `https://${value}`;
}
