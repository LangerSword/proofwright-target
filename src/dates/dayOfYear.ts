export function dayOfYear(date: Date): number {
  const start = Date.UTC(date.getUTCFullYear(), 0, 1);
  return Math.floor((date.getTime() - start) / 86_400_000) + 1;
}

export function dateFromDayOfYear(year: number, day: number): Date | null {
  if (day < 1 || day > 366) return null;
  const date = new Date(Date.UTC(year, 0, 1));
  date.setUTCDate(day);
  return date;
}

export function isLeapDay(date: Date): boolean {
  return date.getUTCMonth() === 1 && date.getUTCDate() === 29;
}

export function dayOfYearLabel(date: Date): string {
  return `${date.getUTCFullYear()}-${String(dayOfYear(date)).padStart(3, '0')}`;
}
