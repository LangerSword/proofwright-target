function stripSchemeAndHost(url: string): string {
  const first = url.charCodeAt(0);
  const isAlpha = (first >= 65 && first <= 90) || (first >= 97 && first <= 122);
  if (!isAlpha) return url;
  let i = 1;
  while (i < url.length) {
    const c = url[i]!.toLowerCase();
    const ok = (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9') || c === '+' || c === '.' || c === '-';
    if (!ok) break;
    i += 1;
  }
  if (!url.startsWith('://', i)) return url;
  const slash = url.indexOf('/', i + 3);
  return slash === -1 ? '' : url.slice(slash);
}

export function urlPathSegments(url: string): string[] {
  let stripped = stripSchemeAndHost(url);
  const q = stripped.indexOf('?');
  const h = stripped.indexOf('#');
  const cut = q === -1 ? h : h === -1 ? q : Math.min(q, h);
  if (cut !== -1) stripped = stripped.slice(0, cut);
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
