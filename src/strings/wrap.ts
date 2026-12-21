export function wrapText(input: string, width: number): string[] {
  if (width <= 0) throw new RangeError('width must be positive');
  const words = input.trim().split(/\s+/).filter((w) => w.length > 0);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (current.length === 0) current = word;
    else if (current.length + 1 + word.length <= width) current += ` ${word}`;
    else {
      lines.push(current);
      current = word;
    }
  }
  if (current.length > 0) lines.push(current);
  return lines;
}

export function indentLines(input: string, prefix = '  '): string {
  return input.split('\n').map((line) => `${prefix}${line}`).join('\n');
}

export function countLines(input: string): number {
  if (input.length === 0) return 0;
  return input.split('\n').length;
}

export function longestLineLength(input: string): number {
  let longest = 0;
  for (const line of input.split('\n')) {
    if (line.length > longest) longest = line.length;
  }
  return longest;
}

export function isWrappedWithin(input: string, width: number): boolean {
  return width > 0 && input.split('\n').every((line) => line.length <= width);
}
