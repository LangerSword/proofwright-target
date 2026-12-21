export function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i += 1) {
    if (n % i === 0) return false;
  }
  return true;
}

export function nextPrime(n: number): number {
  let candidate = Math.max(2, Math.floor(n) + 1);
  while (!isPrime(candidate)) candidate += 1;
  return candidate;
}

export function primeCountUpTo(n: number): number {
  if (n < 2) return 0;
  let count = 0;
  for (let i = 2; i <= n; i += 1) if (isPrime(i)) count += 1;
  return count;
}

export function isTwinPrime(n: number): boolean {
  return isPrime(n) && (isPrime(n - 2) || isPrime(n + 2));
}
