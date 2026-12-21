export function uniqueBy<T, V>(items: T[], keyOf: (item: T) => V): T[] {
  const seen = new Set<V>();
  const out: T[] = [];
  for (const item of items) {
    const key = keyOf(item);
    if (!seen.has(key)) {
      seen.add(key);
      out.push(item);
    }
  }
  return out;
}

export function duplicatesBy<T, V>(items: T[], keyOf: (item: T) => V): T[] {
  const seen = new Set<V>();
  const duplicates: T[] = [];
  for (const item of items) {
    const key = keyOf(item);
    if (seen.has(key)) duplicates.push(item);
    else seen.add(key);
  }
  return duplicates;
}

export function countUnique<T, V>(items: T[], keyOf: (item: T) => V): number {
  return uniqueBy(items, keyOf).length;
}

export function hasDuplicates<T, V>(items: T[], keyOf: (item: T) => V): boolean {
  return duplicatesBy(items, keyOf).length > 0;
}
