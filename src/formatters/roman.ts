const ROMAN_TABLE: Array<[number, string]> = [

  [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],

  [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],

];

export function toRoman(value: number): string {
  if (!Number.isInteger(value) || value < 1 || value > 3999) {
    throw new RangeError('value out of range');
  }
  let remaining = value;
  let out = '';
  for (const [amount, numeral] of ROMAN_TABLE) {
    while (remaining >= amount) {
      out += numeral;
      remaining -= amount;
    }
  }
  return out;
}

export function fromRoman(input: string): number | null {
  const map: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < input.length; i += 1) {
    const current = map[input[i]];
    if (current === undefined) return null;
    const next = map[input[i + 1]];
    total += next !== undefined && next > current ? -current : current;
  }
  return total > 0 ? total : null;
}

export function romanLengthHint(value: number): string {
  if (value < 0) return 'invalid';
  if (value <= 10) return 'short';
  if (value <= 100) return 'medium';
  return 'long';
}

export function isRomanChar(value: string): boolean {
  return value === 'I' || value === 'V' || value === 'X' || value === 'L';
}
