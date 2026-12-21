export function partition<T>(items: T[], predicate: (item: T) => boolean): [T[], T[]] {
  const pass: T[] = [];
  const fail: T[] = [];
  for (const item of items) {
    if (predicate(item)) pass.push(item);
    else fail.push(item);
  }
  return [pass, fail];
}

export function partitionCounts<T>(items: T[], predicate: (item: T) => boolean): { pass: number; fail: number } {
  const [pass, fail] = partition(items, predicate);
  return { pass: pass.length, fail: fail.length };
}

export function oddEvenSplit(values: number[]): { odd: number[]; even: number[] } {
  const [odd, even] = partition(values, (value) => Math.abs(value % 2) === 1);
  return { odd, even };
}

export function majorityPass<T>(items: T[], predicate: (item: T) => boolean): boolean {
  const [pass] = partition(items, predicate);
  return pass.length > items.length - pass.length;
}
