export function startOfMonth(date: Date): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1));
}

export function endOfMonth(date: Date): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0));
}

export function daysUntilMonthEnd(date: Date): number {
  const end = endOfMonth(date);
  return Math.round((end.getTime() - date.getTime()) / 86_400_000);
}

export function isMonthStart(date: Date): boolean {
  return date.getUTCDate() === 1;
}

export function isMonthEnd(date: Date): boolean {
  return date.getUTCDate() === endOfMonth(date).getUTCDate();
}
