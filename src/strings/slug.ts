export function slugify(input: string): string {
  let out = input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
  while (out.startsWith('-')) out = out.slice(1);
  while (out.endsWith('-')) out = out.slice(0, -1);
  return out;
}

export function uniqueSlug(base: string, taken: string[]): string {
  if (taken.length === 0 || !taken.includes(base)) return base;
  let n = 2;
  while (taken.includes(`${base}-${n}`)) n += 1;
  return `${base}-${n}`;
}

export function isSlug(value: string): boolean {
  return value.length > 0 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function slugSegments(value: string): string[] {
  return value.split('-').filter((part) => part.length > 0);
}

export function slugEquals(a: string, b: string): boolean {
  return slugify(a) === slugify(b);
}
