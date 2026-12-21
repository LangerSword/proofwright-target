export function flattenOnce<T>(items: Array<T | T[]>): T[] {
  const out: T[] = [];
  for (const item of items) {
    if (Array.isArray(item)) out.push(...item);
    else out.push(item);
  }
  return out;
}

export function flattenDeep(items: unknown[]): unknown[] {
  const out: unknown[] = [];
  for (const item of items) {
    if (Array.isArray(item)) out.push(...flattenDeep(item));
    else out.push(item);
  }
  return out;
}

export function depthOf(value: unknown): number {
  if (!Array.isArray(value) || value.length === 0) return 0;
  return 1 + Math.max(...value.map((item) => depthOf(item)));
}

export function flattenStrings(items: Array<string | string[]>): string[] {
  return flattenOnce(items).filter((item) => item.length > 0);
}
