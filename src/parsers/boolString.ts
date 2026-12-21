export function parseBoolString(input: string, fallback = false): boolean {
  const value = input.trim().toLowerCase();
  if (value === 'true' || value === '1' || value === 'yes' || value === 'on') return true;
  if (value === 'false' || value === '0' || value === 'no' || value === 'off') return false;
  return fallback;
}

export function boolLabel(value: boolean): string {
  return value ? 'yes' : 'no';
}

export function toggleBoolString(input: string): string {
  const parsed = parseBoolString(input);
  return parsed ? 'false' : 'true';
}

export function boolStringKind(input: string): string {
  const value = input.trim().toLowerCase();
  if (value === '1' || value === '0') return 'numeric';
  if (value === 'yes' || value === 'no') return 'word';
  if (value === 'on' || value === 'off') return 'switch';
  if (value === 'true' || value === 'false') return 'boolean';
  return 'unknown';
}
