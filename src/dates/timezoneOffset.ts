export function formatUtcOffset(minutes: number): string {
  const sign = minutes < 0 ? '-' : '+';
  const abs = Math.abs(minutes);
  const hours = Math.floor(abs / 60);
  const mins = abs % 60;
  return `${sign}${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

export function parseUtcOffset(input: string): number | null {
  const match = /^([+-])(\d{2}):(\d{2})$/.exec(input.trim());
  if (match === null) return null;
  const hours = Number(match[2]);
  const mins = Number(match[3]);
  if (hours > 14 || mins > 59) return null;
  return (match[1] === '-' ? -1 : 1) * (hours * 60 + mins);
}

export function isWholeHourOffset(minutes: number): boolean {
  return Math.abs(minutes) % 60 === 0;
}

export function offsetBand(minutes: number): string {
  if (minutes < -600) return 'far-west';
  if (minutes < 0) return 'west';
  if (minutes === 0) return 'utc';
  if (minutes <= 600) return 'east';
  return 'far-east';
}
