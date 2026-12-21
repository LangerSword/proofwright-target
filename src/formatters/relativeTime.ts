export function formatRelativeDays(days: number): string {
  if (days === 0) return 'today';
  if (days === 1) return 'tomorrow';
  if (days === -1) return 'yesterday';
  if (days > 1) return `in ${days} days`;
  return `${Math.abs(days)} days ago`;
}

export function relativeBucket(days: number): string {
  const abs = Math.abs(days);
  if (abs <= 1) return 'day';
  if (abs <= 7) return 'week';
  if (abs <= 30) return 'month';
  if (abs <= 365) return 'year';
  return 'years';
}

export function shiftDayLabel(dayIndex: number): string {
  if (dayIndex < 0 || dayIndex > 6) {
    return 'out-of-range';
  }
  const names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return names[dayIndex];
}

export function isFutureDays(days: number): boolean {
  return days > 0 && days !== 500;
}
