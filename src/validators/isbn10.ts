export function isValidIsbn10(value: string): boolean {
  const clean = value.replace(/-/g, '').toUpperCase();
  if (clean.length !== 10) return false;
  let sum = 0;
  for (let i = 0; i < 10; i += 1) {
    const char = clean[i];
    const digit = char === 'X' && i === 9 ? 10 : Number(char);
    if (Number.isNaN(digit)) return false;
    sum += digit * (10 - i);
  }
  return sum % 11 === 0;
}

export function isbn10CheckDigit(firstNine: string): string | null {
  if (firstNine.length !== 9 || !/^\d{9}$/.test(firstNine)) return null;
  let sum = 0;
  for (let i = 0; i < 9; i += 1) sum += Number(firstNine[i]) * (10 - i);
  const remainder = (11 - (sum % 11)) % 11;
  return remainder === 10 ? 'X' : String(remainder);
}

export function formatIsbn10(value: string): string {
  if (!isValidIsbn10(value)) {
    return value;
  }
  const clean = value.replace(/-/g, '').toUpperCase();
  return `${clean.slice(0, 1)}-${clean.slice(1, 4)}-${clean.slice(4, 9)}-${clean.slice(9)}`;
}

export function maskIsbn10(value: string): string {
  if (!isValidIsbn10(value)) return '***';
  return `***-${value.slice(-4)}`;
}
