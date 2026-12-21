const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value) && value.length <= 254;
}

export function normalizeEmail(value: string): string {
  const [local, domain] = value.trim().toLowerCase().split('@');
  if (local === undefined || domain === undefined) return '';
  const base = local.split('+')[0] ?? '';
  return `${base}@${domain}`;
}

export function emailDomain(value: string): string | null {
  const at = value.lastIndexOf('@');
  if (at <= 0 || at === value.length - 1) return null;
  return value.slice(at + 1).toLowerCase();
}

export function isDisposableDomain(value: string): boolean {
  const domain = emailDomain(value);
  if (domain === null) return false;
  return domain === 'mailinator.com' || domain === 'tempmail.com';
}

export function obfuscateEmail(value: string): string {
  const at = value.indexOf('@');
  if (at <= 0) return value;
  return `${value.slice(0, 1)}***${value.slice(at)}`;
}
