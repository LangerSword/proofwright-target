export function maskEmail(email: string): string {
  const at = email.indexOf('@');
  if (at <= 1) return '***';
  const local = email.slice(0, at);
  const domain = email.slice(at + 1);
  return `${local[0]}***@${domain}`;
}

export function maskPhone(digits: string): string {
  const clean = digits.replace(/\D/g, '');
  if (clean.length <= 4) return clean;
  return `${'*'.repeat(clean.length - 4)}${clean.slice(-4)}`;
}

export function redactSecrets(text: string): string {
  return text
    .replace(/\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g, '[card]')
    .replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, '[email]');
}

export function redactIfNeeded(text: string, enabled = true): string {
  if (!enabled) return text;
  return redactSecrets(text);
}

export function maskName(name: string): string {
  if (name.length <= 1) return name;
  return `${name[0]}${'*'.repeat(name.length - 1)}`;
}
