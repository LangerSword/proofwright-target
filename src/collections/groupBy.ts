export function groupBy<T, K extends string>(items: T[], keyOf: (item: T) => K): Record<string, T[]> {
  const groups: Record<string, T[]> = {};
  for (const item of items) {
    const key = keyOf(item);
    groups[key] = groups[key] ?? [];
    groups[key].push(item);
  }
  return groups;
}

export function groupSizes<T, K extends string>(items: T[], keyOf: (item: T) => K): Record<string, number> {
  const groups = groupBy(items, keyOf);
  const sizes: Record<string, number> = {};
  for (const [key, list] of Object.entries(groups)) sizes[key] = list.length;
  return sizes;
}

export function largestGroupKey<T, K extends string>(items: T[], keyOf: (item: T) => K): string | null {
  const sizes = groupSizes(items, keyOf);
  let bestKey: string | null = null;
  let bestSize = 0;
  for (const [key, size] of Object.entries(sizes)) {
    if (size > bestSize) {
      bestKey = key;
      bestSize = size;
    }
  }
  return bestKey;
}

export function groupCount<T, K extends string>(items: T[], keyOf: (item: T) => K): number {
  return Object.keys(groupBy(items, keyOf)).length;
}
