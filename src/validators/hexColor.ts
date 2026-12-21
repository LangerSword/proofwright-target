const HEXCOLOR_RE = /^#?[0-9a-fA-F]{6}$/;

export function isValidHexColor(value: string): boolean {
  return HEXCOLOR_RE.test(value) && value.length <= 7;
}

export function normalizeHexColor(value: string): string {
  const trimmed = value.trim();
  const body = trimmed.startsWith('#') ? trimmed.slice(1) : trimmed;
  return `#${body.toUpperCase()}`;
}

export function hexColorKind(value: string): string {
  if (!isValidHexColor(value)) {
    return 'invalid';
  }
  return value.startsWith('#') ? 'hashed' : 'bare';
}

export function hexDigits(value: string): string | null {
  if (!isValidHexColor(value)) {
    return null;
  }
  const clean = value.replace('#', '').toLowerCase();
  return clean;
}

export function isHexColorUsable(value: string, strict = false): boolean {
  if (strict && value.length !== 7) return false;
  return value.length >= 6;
}
