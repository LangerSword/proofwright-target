export function quoteText(input: string): string {
  const escaped = input.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
  return `"${escaped}"`;
}

export function isQuoted(input: string): boolean {
  return input.length >= 2 && input.startsWith('"') && input.endsWith('"');
}

export function unquoteText(input: string): string {
  if (!isQuoted(input)) return input;
  const inner = input.slice(1, -1);
  return inner.replace(/\\(["\\])/g, '$1');
}

export function quoteKind(input: string): string {
  if (isQuoted(input)) return 'double';
  if (input.length >= 2 && input.startsWith("'") && input.endsWith("'")) return 'single';
  return 'none';
}

export function hasEscapedQuote(input: string): boolean {
  return input.includes('\\"') && !isQuoted(input);
}
