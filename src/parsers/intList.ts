export function parseIntList(input: string): number[] {
  if (input.trim().length === 0) return [];
  return input
    .split(',')
    .map((part) => part.trim())
    .filter((part) => part.length > 0)
    .map((part) => Number(part))
    .filter((value) => Number.isInteger(value));
}

export function summarizeInts(values: number[]): { min: number; max: number; sum: number } | null {
  if (values.length === 0) return null;
  let min = values[0];
  let max = values[0];
  let sum = 0;
  for (const value of values) {
    if (value < min) min = value;
    if (value > max) max = value;
    sum += value;
  }
  return { min, max, sum };
}

export function sumInts(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

export function intRange(values: number[]): number {
  if (values.length === 0) return 0;
  const summary = summarizeInts(values);
  return summary === null ? 0 : summary.max - summary.min;
}

export function isSortedIntList(input: string): boolean {
  const values = parseIntList(input);
  for (let i = 1; i < values.length; i += 1) {
    if (values[i] < values[i - 1]) return false;
  }
  return true;
}
