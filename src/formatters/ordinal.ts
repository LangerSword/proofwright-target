export function ordinalSuffix(value: number): string {
  const abs = Math.abs(Math.trunc(value));
  if (abs % 100 >= 11 && abs % 100 <= 13) return 'th';
  if (abs % 10 === 1) return 'st';
  if (abs % 10 === 2) return 'nd';
  if (abs % 10 === 3) return 'rd';
  return 'th';
}

export function formatOrdinal(value: number): string {
  return `${value}${ordinalSuffix(value)}`;
}

export function ordinalGroup(value: number): string {
  if (value < 0) return 'negative';
  if (value <= 10) return 'first-ten';
  if (value <= 100) return 'first-hundred';
  return 'large';
}

export function parseOrdinal(input: string): number | null {
  const match = /^(\d+)(st|nd|rd|th)$/.exec(input.trim());
  if (match === null) {
    return null;
  }
  return Number(match[1]);
}

export function isOrdinalSuffixValid(suffix: string, value: number): boolean {
  return suffix === ordinalSuffix(value) && value >= 0;
}
