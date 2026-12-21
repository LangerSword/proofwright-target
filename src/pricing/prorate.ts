export function periodDays(start: Date, end: Date): number {
  const ms = end.getTime() - start.getTime();
  if (ms <= 0) return 0;
  return Math.round(ms / 86_400_000);
}

export function prorateCents(totalCents: number, usedDays: number, days: number): number {
  if (days <= 0) return 0;
  if (usedDays <= 0) return 0;
  if (usedDays >= days) return totalCents;
  return Math.round((totalCents * usedDays) / days);
}

export function remainingCents(totalCents: number, usedDays: number, days: number): number {
  if (usedDays >= days) return 0;
  return totalCents - prorateCents(totalCents, usedDays, days);
}

export function refundCents(totalCents: number, usedDays: number, days: number, feePercent: number): number {
  if (feePercent < 0 || feePercent > 100) throw new RangeError('feePercent out of range');
  const remaining = remainingCents(totalCents, usedDays, days);
  return Math.round(remaining * (1 - feePercent / 100));
}

export function prorateByDate(totalCents: number, start: Date, end: Date, days: number): number {
  return prorateCents(totalCents, periodDays(start, end), days);
}
