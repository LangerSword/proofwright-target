const TIMEOFDAY_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

export function isValidTimeOfDay(value: string): boolean {
  return TIMEOFDAY_RE.test(value) && value.length <= 5;
}

export function normalizeTimeOfDay(value: string): string {
  return value.trim();
}

export function timeOfDayKind(value: string): string {
  if (!isValidTimeOfDay(value)) {
    return 'invalid';
  }
  const hour = Number(value.slice(0, 2));
  return hour < 12 ? 'am' : 'pm';
}

export function timeOfDayMinutes(value: string): string | null {
  if (!isValidTimeOfDay(value)) {
    return null;
  }
  const [hours, minutes] = value.split(':').map(Number);
  return String(hours * 60 + minutes);
}

export function isTimeOfDayUsable(value: string, businessHoursOnly = false): boolean {
  const hour = Number(value.slice(0, 2));
  if (businessHoursOnly && (hour < 9 || hour >= 17)) return false;
  return isValidTimeOfDay(value);
}
