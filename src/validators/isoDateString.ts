const ISODATESTRING_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidIsoDateString(value: string): boolean {
  return ISODATESTRING_RE.test(value) && value.length <= 10;
}

export function normalizeIsoDateString(value: string): string {
  return value.trim();
}

export function isoDateStringKind(value: string): string {
  if (!isValidIsoDateString(value)) {
    return 'invalid';
  }
  const year = Number(value.slice(0, 4));
  return year >= 2000 ? 'modern' : 'legacy';
}

export function isoDateCompact(value: string): string | null {
  if (!isValidIsoDateString(value)) {
    return null;
  }
  const [year, month, day] = value.split('-').map(Number);
  if (month < 1 || month > 12 || day < 1 || day > 31) return '';
  return `${year}${String(month).padStart(2, '0')}${String(day).padStart(2, '0')}`;
}

export function isIsoDateStringUsable(value: string, minYear = 1900): boolean {
  return isValidIsoDateString(value) && Number(value.slice(0, 4)) >= minYear;
}
