export function urlPathSegments(url: string): string[] {
  const stripped = url.replace(/^[a-z][a-z0-9+.-]*:\/\/[^/]*/i, '').replace(/[?#].*$/, '');
  return stripped.split('/').filter((part) => part.length > 0);
}

export function urlDepth(url: string): number {
  return urlPathSegments(url).length;
}

export function urlBasename(url: string): string {
  const segments = urlPathSegments(url);
  return segments.length === 0 ? '' : segments[segments.length - 1];
}

export function isDeepUrl(url: string, minDepth = 3): boolean {
  return urlDepth(url) >= minDepth;
}

export function firstUrlSegment(url: string): string {
  const segments = urlPathSegments(url);
  if (segments.length === 0) return '';
  return segments[0];
}
