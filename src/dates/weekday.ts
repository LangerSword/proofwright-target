export function isoWeekday(date: Date): number {
  const day = date.getUTCDay();
  return day === 0 ? 7 : day;
}

export function isWeekend(date: Date): boolean {
  const day = isoWeekday(date);
  return day === 6 || day === 7;
}

export function nextBusinessDay(date: Date): Date {
  const next = new Date(date.getTime());
  do {
    next.setUTCDate(next.getUTCDate() + 1);
  } while (isWeekend(next));
  return next;
}

export function weekdayName(date: Date): string {
  const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return names[date.getUTCDay()];
}
