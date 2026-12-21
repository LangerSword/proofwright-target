export function isRelativeUrl(value: string): boolean {
  return value.length > 0 && !/^[a-z][a-z0-9+.-]*:/i.test(value) && !value.startsWith('//');
}

export function resolveRelative(base: string, rel: string): string {
  if (isRelativeUrl(rel) === false) return rel;
  const cleanBase = base.replace(/\/+$/, '');
  const cleanRel = rel.replace(/^\.\//, '').replace(/^\/+/, '');
  return `${cleanBase}/${cleanRel}`;
}

export function relativeDepth(value: string): number {
  if (!isRelativeUrl(value)) return 0;
  const ups = value.split('/').filter((part) => part === '..').length;
  const downs = value.split('/').filter((part) => part.length > 0 && part !== '..' && part !== '.').length;
  return downs - ups;
}

export function isParentRelative(value: string): boolean {
  return value === '..' || value.startsWith('../');
}
