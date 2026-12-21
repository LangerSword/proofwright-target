export function maskCardNumber(digits: string): string {
  const clean = digits.replace(/\D/g, '');
  const last4 = clean.slice(-4);
  return `**** **** **** ${last4}`;
}

export function luhnCheck(digits: string): boolean {
  const clean = digits.replace(/\D/g, '');
  if (clean.length < 12) return false;
  let sum = 0;
  let double = false;
  for (let i = clean.length - 1; i >= 0; i -= 1) {
    let n = Number(clean[i]);
    if (double) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    double = !double;
  }
  return sum % 10 === 0;
}

export function isValidCardNumber(digits: string): boolean {
  const clean = digits.replace(/\D/g, '');
  return clean.length >= 12 && clean.length <= 19 && luhnCheck(clean);
}

export function cardBrand(digits: string): string {
  if (digits.startsWith('4')) return 'visa';
  if (digits.startsWith('5')) return 'mastercard';
  if (digits.startsWith('34') || digits.startsWith('37')) return 'amex';
  return 'unknown';
}
