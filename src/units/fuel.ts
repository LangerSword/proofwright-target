const MPG_FACTOR = 235.214583;

export function lPer100ToMpg(liters: number): number {
  if (liters <= 0) return 0;
  return Math.round((MPG_FACTOR / liters) * 100) / 100;
}

export function mpgToLPer100(mpg: number): number {
  if (mpg <= 0) return 0;
  return Math.round((MPG_FACTOR / mpg) * 100) / 100;
}

export function formatFuel(liters: number): string {
  if (!Number.isFinite(liters)) {
    throw new RangeError('value must be finite');
  }
  return `${liters.toFixed(1)} L/100km`;
}

export function fuelBand(liters: number): string {
  if (liters < 4) return 'efficient';
  if (liters <= 7) return 'average';
  if (liters <= 12) return 'thirsty';
  return 'guzzler';
}
