export function hostOf(url: string): string {
  const withoutScheme = url.replace(/^[a-z][a-z0-9+.-]*:\/\//i, '');
  const end = withoutScheme.search(/[/?#]/);
  const authority = end === -1 ? withoutScheme : withoutScheme.slice(0, end);
  return authority.replace(/^[^@]*@/, '').replace(/:\d+$/, '').toLowerCase();
}

export function domainOf(url: string): string {
  const host = hostOf(url);
  const parts = host.split('.');
  return parts.length <= 2 ? host : parts.slice(-2).join('.');
}

export function subdomainOf(url: string): string {
  const host = hostOf(url);
  const domain = domainOf(url);
  if (host === domain) return '';
  return host.slice(0, host.length - domain.length - 1);
}

export function hasWww(url: string): boolean {
  return hostOf(url).startsWith('www.');
}
