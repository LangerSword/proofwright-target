export function toBinaryString(input: string): string {
  return Array.from(input)
    .map((char) => char.charCodeAt(0).toString(2).padStart(8, '0'))
    .join(' ');
}

export function fromBinaryString(input: string): string {
  return input
    .trim()
    .split(/\s+/)
    .filter((part) => part.length > 0)
    .map((part) => String.fromCharCode(Number.parseInt(part, 2)))
    .join('');
}

export function bitCount(value: number): number {
  let count = 0;
  let n = Math.abs(Math.trunc(value));
  while (n > 0) {
    count += n & 1;
    n >>= 1;
  }
  return count;
}

export function isBinaryText(input: string): boolean {
  return input.length > 0 && /^[01 ]+$/.test(input);
}

export function binaryByteLength(input: string): number {
  const trimmed = input.trim();
  return trimmed.length === 0 ? 0 : trimmed.split(/\s+/).length;
}
