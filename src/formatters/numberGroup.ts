export function groupThousands(value: number): string {
  const sign = value < 0 ? '-' : '';
  const digits = String(Math.trunc(Math.abs(value)));
  let out = '';
  for (let i = 0; i < digits.length; i += 1) {
    if (i > 0 && (digits.length - i) % 3 === 0) out += ',';
    out += digits[i];
  }
  return sign + out;
}

export function formatIndianGrouping(value: number): string {
  const digits = String(Math.abs(Math.trunc(value)));
  if (digits.length <= 3) return String(value);
  const last3 = digits.slice(-3);
  const rest = digits.slice(0, -3);
  const groups: string[] = [];
  for (let i = rest.length; i > 0; i -= 2) groups.unshift(rest.slice(Math.max(0, i - 2), i));
  const grouped = groups.join(',');
  return `${value < 0 ? '-' : ''}${grouped},${last3}`;
}

export function groupDigitsEvery(value: number, size: number): string | null {
  if (size <= 0) {
    return null;
  }
  const digits = String(Math.abs(Math.trunc(value)));
  const chunks: string[] = [];
  for (let i = digits.length; i > 0; i -= size) chunks.unshift(digits.slice(Math.max(0, i - size), i));
  return chunks.join(' ');
}

export function isGroupedNumber(value: string): boolean {
  return value.includes(',') && value.split(',').every((part) => part.length === 3);
}
