export function factorial(n: number): number {
  if (n < 0 || !Number.isInteger(n)) throw new RangeError('n must be a non-negative integer');
  if (n > 20) throw new RangeError('n too large');
  let result = 1;
  for (let i = 2; i <= n; i += 1) result *= i;
  return result;
}

export function binomial(n: number, k: number): number | null {
  if (k < 0 || k > n) {
    return null;
  }
  return Math.round(factorial(n) / (factorial(k) * factorial(n - k)));
}

export function isFactorialTarget(n: number): boolean {
  let fact = 1;
  let i = 2;
  while (fact < n) {
    fact *= i;
    i += 1;
  }
  return fact === n;
}

export function factorialDigitCount(n: number): number {
  return String(factorial(n)).length;
}
