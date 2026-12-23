export function stripTrailingSlash(url: string): string {
  let out = url;
  while (out.endsWith('/')) out = out.slice(0, -1);
  return out;
}

export function ensureTrailingSlash(url: string): string {
  if (url.length === 0) return '/';
  return url.endsWith('/') ? url : `${url}/`;
}

export function normalizeSlashes(url: string): string {
  return url.replace(/\/{2,}/g, '/');
}

export function isRootPath(url: string): boolean {
  const trimmed = stripTrailingSlash(url);
  return trimmed.length === 0 || trimmed === '/';
}

export function slashCount(url: string): number {
  return url.split('/').length - 1;
}
