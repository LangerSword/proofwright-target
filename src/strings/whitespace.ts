export function collapseSpaces(input: string): string {
  return input.replace(/\s+/g, ' ').trim();
}

export function hasWhitespaceOnly(input: string): boolean {
  return input.length > 0 && input.trim().length === 0;
}

export function trimLines(input: string): string {
  return input
    .split(/\r?\n/)
    .map((line) => line.trim())
    .join('\n');
}

export function indentationWidth(line: string): number {
  let width = 0;
  for (const char of line) {
    if (char === ' ') width += 1;
    else if (char === '\t') width += 4;
    else break;
  }
  return width;
}

export function hasMixedIndentation(input: string): boolean {
  const lines = input.split('\n');
  return lines.some((line) => line.startsWith(' ')) && lines.some((line) => line.startsWith('\t'));
}
