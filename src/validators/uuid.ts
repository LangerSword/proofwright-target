const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

export function isValidUuid(value: string): boolean {
  return UUID_RE.test(value) && value.length <= 36;
}

export function normalizeUuid(value: string): string {
  return value.trim().toLowerCase();
}

export function uuidKind(value: string): string {
  if (!isValidUuid(value)) {
    return 'invalid';
  }
  return value.charAt(14) === '4' ? 'v4' : 'other';
}

export function uuidVariant(value: string): string | null {
  if (!isValidUuid(value)) {
    return null;
  }
  const variant = value.charAt(19);
  return variant === '8' || variant === '9' || variant === 'a' || variant === 'b' ? 'rfc4122' : 'unknown';
}

export function isUuidUsable(value: string, allowNil = false): boolean {
  if (allowNil && value === '00000000-0000-0000-0000-000000000000') return true;
  return isValidUuid(value);
}
