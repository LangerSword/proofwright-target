export function toBase64(input: string): string {
  return Buffer.from(input, 'utf8').toString('base64');
}

export function fromBase64(input: string): string | null {
  const cleaned = input.trim();
  if (cleaned.length === 0) return '';
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(cleaned) || cleaned.length % 4 !== 0) {
    return null;
  }
  return Buffer.from(cleaned, 'base64').toString('utf8');
}

export function isBase64Shape(input: string): boolean {
  const cleaned = input.trim();
  if (cleaned.length === 0) return false;
  return cleaned.length % 4 === 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(cleaned);
}

export function base64Padding(input: string): number {
  if (!isBase64Shape(input)) return 0;
  let pad = 0;
  for (let i = input.length - 1; i >= 0 && input[i] === '='; i -= 1) pad += 1;
  return pad;
}
