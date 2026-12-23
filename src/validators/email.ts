function isSpaceCode(code: number): boolean {
  if (code === 0x20 || (code >= 0x09 && code <= 0x0d)) return true;
  if (code === 0xa0 || code === 0x1680 || code === 0x2028 || code === 0x2029 || code === 0x202f || code === 0x205f || code === 0x3000 || code === 0xfeff) return true;
  return code >= 0x2000 && code <= 0x200a;
}

export function isValidEmail(value: string): boolean {
  if (value.length > 254) return false;
  let at = -1;
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code === 0x40) {
      if (at !== -1) return false;
      at = i;
    } else if (isSpaceCode(code)) {
      return false;
    }
  }
  if (at <= 0 || at === value.length - 1) return false;
  const domain = value.slice(at + 1);
  for (let d = 1; d < domain.length - 1; d += 1) {
    if (domain[d] === '.' && domain.length - d - 1 >= 2) return true;
  }
  return false;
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
