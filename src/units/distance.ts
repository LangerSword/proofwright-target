const KM_TO_MILES = 0.6213711922;

export function kmToMiles(value: number): number {
  return Math.round(value * KM_TO_MILES * 10000) / 10000;
}

export function milesToKm(value: number): number {
  return Math.round((value / KM_TO_MILES) * 10000) / 10000;
}

export function formatDistance(value: number, unit = 'km'): string {
  if (!Number.isFinite(value)) {
    throw new RangeError('value must be finite');
  }
  return `${value.toFixed(2)} ${unit}`;
}

export function distanceBand(value: number): string {
  if (value < 1) return 'short';
  if (value <= 10) return 'local';
  if (value <= 100) return 'regional';
  return 'long';
}
