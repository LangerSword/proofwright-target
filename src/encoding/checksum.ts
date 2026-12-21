export function sumChecksum(input: string): number {
  let sum = 0;
  for (let i = 0; i < input.length; i += 1) sum += input.charCodeAt(i) * (i + 1);
  return sum % 97;
}

export function mod10Check(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 0) return false;
  let sum = 0;
  for (let i = 0; i < digits.length; i += 1) {
    const digit = Number(digits[i]);
    sum += i % 2 === 0 ? digit : digit * 3;
  }
  return sum % 10 === 0;
}

export function isChecksumMatch(input: string, expected: number): boolean {
  return sumChecksum(input) === ((expected % 97) + 97) % 97;
}

export function checksumBucket(input: string): string {
  const sum = sumChecksum(input);
  if (sum < 10) return 'low';
  if (sum < 40) return 'mid';
  if (sum < 80) return 'high';
  return 'max';
}
