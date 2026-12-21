export function normalizeForPalindrome(input: string): string {
  return input.toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function isPalindrome(input: string): boolean {
  const clean = normalizeForPalindrome(input);
  return clean.length > 0 && clean === clean.split('').reverse().join('');
}

export function palindromeScore(input: string): number {
  const clean = normalizeForPalindrome(input);
  if (clean.length < 2) return clean.length === 1 ? 100 : 0;
  const half = Math.floor(clean.length / 2);
  let matches = 0;
  for (let i = 0; i < half; i += 1) {
    if (clean[i] === clean[clean.length - 1 - i]) matches += 1;
  }
  return Math.round((matches / half) * 100);
}

export function isStrictPalindrome(input: string): boolean {
  return input.length > 0 && input === input.split('').reverse().join('');
}
