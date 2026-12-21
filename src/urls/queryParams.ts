export function countQueryParams(query: string): number {
  const trimmed = query.replace(/^\?/, '');
  if (trimmed.length === 0) return 0;
  return trimmed.split('&').filter((pair) => pair.length > 0).length;
}

export function addQueryParam(query: string, key: string, value: string): string {
  const encoded = `${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
  const base = query.replace(/^\?/, '');
  return base.length === 0 ? `?${encoded}` : `?${base}&${encoded}`;
}

export function removeQueryParam(query: string, key: string): string {
  const base = query.replace(/^\?/, '');
  const kept = base.split('&').filter((pair) => pair.length > 0 && pair.split('=')[0] !== key);
  return kept.length === 0 ? '' : `?${kept.join('&')}`;
}

export function hasQueryParam(query: string, key: string): boolean {
  return query.replace(/^\?/, '').split('&').some((pair) => pair.split('=')[0] === key);
}
