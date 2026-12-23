export function isRelativeUrl(value: string): boolean {
  return value.length > 0 && !/^[a-z][a-z0-9+.-]*:/i.test(value) && !value.startsWith('//');
}

export function resolveRelative(base: string, rel: string): string {
  if (isRelativeUrl(rel) === false) return rel;
  let cleanBase = base;
  while (cleanBase.endsWith('/')) cleanBase = cleanBase.slice(0, -1);
  let cleanRel = rel.startsWith('./') ? rel.slice(2) : rel;
  while (cleanRel.startsWith('/')) cleanRel = cleanRel.slice(1);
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
