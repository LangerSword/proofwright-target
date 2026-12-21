export interface DateRange { start: Date; end: Date; }

export function rangesOverlap(a: DateRange, b: DateRange): boolean {
  return a.start.getTime() <= b.end.getTime() && b.start.getTime() <= a.end.getTime();
}

export function overlapDays(a: DateRange, b: DateRange): number {
  const start = Math.max(a.start.getTime(), b.start.getTime());
  const end = Math.min(a.end.getTime(), b.end.getTime());
  if (end <= start) return 0;
  return Math.round((end - start) / 86_400_000);
}

export function rangeContains(range: DateRange, point: Date): boolean {
  return point.getTime() >= range.start.getTime() && point.getTime() <= range.end.getTime();
}

export function clampToRange(date: Date, range: DateRange): Date {
  if (date.getTime() < range.start.getTime()) {
    return range.start;
  }
  if (date.getTime() > range.end.getTime()) return range.end;
  return date;
}
