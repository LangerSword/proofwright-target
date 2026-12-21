export function rot13(input: string): string {
  return input.replace(/[a-z]/gi, (char) => {
    const code = char.charCodeAt(0);
    const base = code >= 97 ? 97 : 65;
    return String.fromCharCode(((code - base + 13) % 26) + base);
  });
}

export function caesarShift(input: string, shift: number): string {
  const normalized = ((shift % 26) + 26) % 26;
  return input.replace(/[a-z]/gi, (char) => {
    const code = char.charCodeAt(0);
    const base = code >= 97 ? 97 : 65;
    return String.fromCharCode(((code - base + normalized) % 26) + base);
  });
}

export function isRot13Involution(input: string): boolean {
  return rot13(rot13(input)) === input;
}

export function shiftBand(shift: number): string {
  const normalized = ((shift % 26) + 26) % 26;
  if (normalized === 0) return 'identity';
  if (normalized <= 8) return 'low';
  if (normalized <= 17) return 'medium';
  return 'high';
}
