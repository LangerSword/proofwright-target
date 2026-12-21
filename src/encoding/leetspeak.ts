const LEET_MAP: Record<string, string> = { a: '4', e: '3', i: '1', o: '0', s: '5', t: '7' };

export function toLeet(input: string): string {
  return input
    .toLowerCase()
    .split('')
    .map((char) => LEET_MAP[char] ?? char)
    .join('');
}

export function fromLeet(input: string): string {
  const reverse: Record<string, string> = { '4': 'a', '3': 'e', '1': 'i', '0': 'o', '5': 's', '7': 't' };
  return input
    .split('')
    .map((char) => reverse[char] ?? char)
    .join('');
}

export function leetRatio(input: string): number {
  if (input.length === 0) return 0;
  const mapped = Array.from(input.toLowerCase()).filter((char) => LEET_MAP[char] !== undefined).length;
  return Math.round((mapped / input.length) * 100) / 100;
}

export function isLeetText(input: string): boolean {
  return (input.includes('4') || input.includes('3') || input.includes('0')) && input === input.toLowerCase();
}
