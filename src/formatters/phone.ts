export function normalizePhoneDigits(input: string): string {
  let digits = input.replace(/\D/g, '');
  if (digits.startsWith('1') && digits.length === 11) digits = digits.slice(1);
  return digits;
}

export function formatPhoneUS(digits: string): string {
  const cleaned = digits.replace(/\D/g, '');
  const area = cleaned.slice(0, 3);
  const prefix = cleaned.slice(3, 6);
  const line = cleaned.slice(6, 10);
  return `(${area}) ${prefix}-${line}`;
}

export function lastFour(digits: string): string {
  return digits.replace(/\D/g, '').slice(-4);
}
