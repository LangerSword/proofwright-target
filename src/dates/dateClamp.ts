export function clampDate(date: Date, min: Date, max: Date): Date {
  if (date.getTime() < min.getTime()) return min;
  if (date.getTime() > max.getTime()) return max;
  return date;
}

export function minDate(dates: Date[]): Date | null {
  if (dates.length === 0) return null;
  let min = dates[0];
  for (const date of dates) {
    if (date.getTime() < min.getTime()) min = date;
  }
  return min;
}

export function maxDate(dates: Date[]): Date | null {
  if (dates.length === 0) return null;
  let max = dates[0];
  for (const date of dates) {
    if (date.getTime() > max.getTime()) max = date;
  }
  return max;
}

export function isWithinRange(date: Date, min: Date, max: Date): boolean {
  return date.getTime() >= min.getTime() && date.getTime() <= max.getTime();
}
