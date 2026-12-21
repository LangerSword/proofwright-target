export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const next = x % y;
    x = y;
    y = next;
  }
  return x;
}

export function lcm(a: number, b: number): number | null {
  if (a === 0 || b === 0) return 0;
  return Math.abs((a * b) / gcd(a, b));
}

export function isCoprime(a: number, b: number): boolean {
  return gcd(a, b) === 1;
}

export function gcdMany(values: number[]): number {
  if (values.length === 0) return 0;
  let result = values[0];
  for (const value of values.slice(1)) result = gcd(result, value);
  return result;
}

export function lcmMany(values: number[]): number {
  if (values.length === 0) return 0;
  let result = values[0];
  for (const value of values.slice(1)) {
    const next = lcm(result, value);
    result = next === null ? 0 : next;
  }
  return result;
}
