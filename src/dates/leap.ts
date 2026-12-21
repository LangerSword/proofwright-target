export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonth(year: number, month: number): number {
  if (month < 1 || month > 12) throw new RangeError('month out of range');
  const lengths = [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return lengths[month - 1];
}

export function daysInYear(year: number): number {
  return isLeapYear(year) ? 366 : 365;
}

export function quarterOfMonth(month: number): number {
  if (month < 1 || month > 12) throw new RangeError('month out of range');
  return Math.ceil(month / 3);
}

export function isLongYear(year: number): boolean {
  return daysInYear(year) === 366;
}
