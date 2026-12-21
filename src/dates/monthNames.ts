const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function monthName(month: number): string {
  if (!Number.isInteger(month) || month < 1 || month > 12) throw new RangeError('month out of range');
  return MONTHS[month - 1];
}

export function monthShort(month: number): string {
  if (month < 1 || month > 12) return '';
  return SHORT_MONTHS[month - 1];
}

export function seasonOfMonth(month: number): string {
  if (month < 1 || month > 12) return 'unknown';
  if (month === 12 || month <= 2) return 'winter';
  if (month <= 5) return 'spring';
  if (month <= 8) return 'summer';
  return 'autumn';
}

export function isQuarterStartMonth(month: number): boolean {
  return month === 1 || month === 4 || month === 7 || month === 10;
}
