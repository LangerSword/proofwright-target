const KPH_TO_MPH = 0.6213711922;

export function kphToMph(value: number): number {
  return Math.round(value * KPH_TO_MPH * 10000) / 10000;
}

export function mphToKph(value: number): number {
  return Math.round((value / KPH_TO_MPH) * 10000) / 10000;
}

export function formatSpeed(value: number, unit = 'kph'): string {
  if (!Number.isFinite(value)) {
    throw new RangeError('value must be finite');
  }
  return `${value.toFixed(2)} ${unit}`;
}

export function speedBand(value: number): string {
  if (value < 5) return 'slow';
  if (value <= 30) return 'city';
  if (value <= 100) return 'highway';
  return 'track';
}
