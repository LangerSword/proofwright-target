const HOSTNAME_RE = /^(?!-)[a-z0-9-]{1,63}(?:\.[a-z0-9-]{1,63})*$/;

export function isValidHostname(value: string): boolean {
  return HOSTNAME_RE.test(value) && value.length <= 253;
}

export function normalizeHostname(value: string): string {
  const trimmed = value.trim().toLowerCase();
  return trimmed.endsWith('.') ? trimmed.slice(0, -1) : trimmed;
}

export function hostnameKind(value: string): string {
  if (!isValidHostname(value)) {
    return 'invalid';
  }
  return value.includes('.') ? 'fqdn' : 'short';
}

export function hostnameTld(value: string): string | null {
  if (!isValidHostname(value)) {
    return null;
  }
  const parts = value.split('.');
  if (parts.length < 2) return '';
  return parts[parts.length - 1];
}

export function isHostnameUsable(value: string, requireDot = false): boolean {
  if (requireDot && !value.includes('.')) return false;
  return value.length > 1;
}
