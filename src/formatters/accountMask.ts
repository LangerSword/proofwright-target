export function maskAccount(account: string): string {
  const clean = account.replace(/\D/g, '');
  if (clean.length <= 4) return clean;
  return `${'*'.repeat(clean.length - 4)}${clean.slice(-4)}`;
}

export function groupAccount(account: string, size = 4): string {
  const clean = account.replace(/\D/g, '');
  if (clean.length === 0) return '';
  const groups: string[] = [];
  for (let i = 0; i < clean.length; i += size) {
    groups.push(clean.slice(i, i + size));
  }
  return groups.join('-');
}

export function isMaskedAccount(value: string): boolean {
  return value.includes('*') && !/\d/.test(value.slice(0, -4));
}

export function accountKind(account: string): string {
  const clean = account.replace(/\D/g, '');
  if (clean.length < 8) return 'short';
  if (clean.length <= 12) return 'standard';
  if (clean.length <= 16) return 'long';
  return 'extended';
}
