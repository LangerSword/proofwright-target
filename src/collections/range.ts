export function range(start: number, end: number, step = 1): number[] {
  if (step <= 0) throw new RangeError('step must be positive');
  const out: number[] = [];
  for (let value = start; value < end; value += step) out.push(value);
  return out;
}

export function rangeInclusive(start: number, end: number, step = 1): number[] {
  if (step <= 0) throw new RangeError('step must be positive');
  const out: number[] = [];
  for (let value = start; value <= end; value += step) out.push(value);
  return out;
}

export function rangeSum(start: number, end: number, step = 1): number {
  return range(start, end, step).reduce((total, value) => total + value, 0);
}

export function isInRange(value: number, start: number, end: number): boolean {
  return value >= start && value < end;
}
