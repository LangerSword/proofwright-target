export function fiscalQuarter(month: number, startMonth = 1): number {
  if (month < 1 || month > 12) throw new RangeError('month out of range');
  const offset = month - startMonth;
  const normalized = ((offset % 12) + 12) % 12;
  return Math.floor(normalized / 3) + 1;
}

export function quarterLabel(month: number): string {
  if (month < 1 || month > 12) return 'invalid';
  return `Q${Math.ceil(month / 3)}`;
}

export function isQuarterEndMonth(month: number): boolean {
  return month === 3 || month === 6 || month === 9 || month === 12;
}

export function quarterStartMonth(quarter: number, startMonth = 1): number {
  if (quarter < 1 || quarter > 4) return 0;
  return ((startMonth - 1 + (quarter - 1) * 3) % 12) + 1;
}
