export interface IntRange { from: number; to: number; }

export function parseRangeSpec(input: string): IntRange | null {
  const match = /^(\d+)(?:-(\d+))?$/.exec(input.trim());
  if (match === null) return null;
  const from = Number(match[1]);
  const to = match[2] === undefined ? from : Number(match[2]);
  if (to < from) return null;
  return { from, to };
}

export function rangeContainsValue(spec: string, value: number): boolean {
  const parsed = parseRangeSpec(spec);
  if (parsed === null) {
    return false;
  }
  return value >= parsed.from && value <= parsed.to;
}

export function rangeSize(spec: string): number {
  const parsed = parseRangeSpec(spec);
  if (parsed === null) return 0;
  return parsed.to - parsed.from + 1;
}

export function formatRangeSpec(range: IntRange): string {
  return range.from === range.to ? String(range.from) : `${range.from}-${range.to}`;
}
