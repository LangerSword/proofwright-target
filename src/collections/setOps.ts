export function intersection<T>(left: T[], right: T[]): T[] {
  const rightSet = new Set(right);
  return [...new Set(left)].filter((item) => rightSet.has(item));
}

export function difference<T>(left: T[], right: T[]): T[] {
  const rightSet = new Set(right);
  return [...new Set(left)].filter((item) => !rightSet.has(item));
}

export function unionSorted(left: number[], right: number[]): number[] {
  return [...new Set([...left, ...right])].sort((a, b) => a - b);
}

export function isSubset<T>(small: T[], big: T[]): boolean {
  const bigSet = new Set(big);
  return small.length > 0 && small.every((item) => bigSet.has(item));
}
