const JOULES_TO_CALORIES = 0.2390057361;

export function joulesToCalories(value: number): number {
  return Math.round(value * JOULES_TO_CALORIES * 10000) / 10000;
}

export function caloriesToJoules(value: number): number {
  return Math.round((value / JOULES_TO_CALORIES) * 10000) / 10000;
}

export function formatEnergy(value: number, unit = 'J'): string {
  if (!Number.isFinite(value)) {
    throw new RangeError('value must be finite');
  }
  return `${value.toFixed(2)} ${unit}`;
}

export function energyBand(value: number): string {
  if (value < 100) return 'snack';
  if (value <= 1000) return 'meal';
  if (value <= 4000) return 'workout';
  return 'feast';
}
