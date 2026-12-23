export function escapeNonAscii(input: string): string {
  return Array.from(input)
    .map((char) => {
      const code = char.codePointAt(0) ?? 0;
      if (code <= 0x7e) return char;
      return `\\u${code.toString(16).padStart(4, '0')}`;
    })
    .join('');
}

export function unescapeUnicode(input: string): string {
  return input.replace(/\\u([0-9a-fA-F]{4})/g, (_, hex: string) => String.fromCharCode(Number.parseInt(hex, 16)));
}

export function asciiRatio(input: string): number {
  if (input.length === 0) return 1;
  const ascii = Array.from(input).filter((char) => (char.codePointAt(0) ?? 0) <= 0x7e).length;
  return Math.round((ascii / input.length) * 100) / 100;
}

export function isAsciiText(input: string): boolean {
  return Array.from(input).every((char) => (char.codePointAt(0) ?? 0) <= 0x7e);
}
