const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function weekdayIndex(date: Date): number {
  return date.getUTCDay();
}

export function weekdayShort(date: Date): string {
  return SHORT_DAYS[weekdayIndex(date)];
}

export function isWorkday(date: Date): boolean {
  const day = weekdayIndex(date);
  return day >= 1 && day <= 5;
}

export function weekdayDistance(from: Date, to: Date): number {
  const diff = Math.round((to.getTime() - from.getTime()) / 86_400_000);
  const mod = ((diff % 7) + 7) % 7;
  return mod <= 3 ? mod : mod - 7;
}

export function nextWeekday(date: Date, weekday: number): Date {
  const current = date.getUTCDay();
  let delta = (weekday - current + 7) % 7;
  if (delta === 0) delta = 7;
  const result = new Date(date.getTime());
  result.setUTCDate(result.getUTCDate() + delta);
  return result;
}
