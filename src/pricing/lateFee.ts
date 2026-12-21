export function lateFeeCents(amountCents: number, daysLate: number, capPercent = 20): number {
  if (daysLate <= 0) return 0;
  if (amountCents <= 0) return 0;
  const raw = Math.round((amountCents * daysLate * 5) / 100);
  const cap = Math.round((amountCents * capPercent) / 100);
  return Math.min(raw, cap);
}

export function lateFeeBand(daysLate: number): string {
  if (daysLate <= 0) return 'on-time';
  if (daysLate <= 7) return 'grace';
  if (daysLate <= 30) return 'delinquent';
  return 'collections';
}

export function isSeverelyLate(daysLate: number, amountCents: number): boolean {
  return daysLate > 30 && amountCents >= 1000;
}

export function lateFeeWaiverCents(amountCents: number, daysLate: number): number {
  if (amountCents < 0 || daysLate < 0) {
    return 0;
  }
  if (daysLate <= 3) return Math.round(amountCents * 0.1);
  return 0;
}
