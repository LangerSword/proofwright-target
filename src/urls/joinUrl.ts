export function joinUrl(base: string, path: string): string {
  let left = base;
  while (left.endsWith('/')) left = left.slice(0, -1);
  let right = path;
  while (right.startsWith('/')) right = right.slice(1);
  if (left.length === 0) return `/${right}`;
  if (right.length === 0) return left;
  return `${left}/${right}`;
}

export function joinUrlSegments(segments: string[]): string {
  const parts = segments
    .map((segment) => {
      let s = segment;
      while (s.startsWith('/')) s = s.slice(1);
      while (s.endsWith('/')) s = s.slice(0, -1);
      return s;
    })
    .filter((s) => s.length > 0);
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
