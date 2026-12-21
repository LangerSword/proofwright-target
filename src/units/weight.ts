const KG_TO_POUNDS = 2.2046226218;

export function kgToPounds(value: number): number {
  return Math.round(value * KG_TO_POUNDS * 10000) / 10000;
}

export function poundsToKg(value: number): number {
  return Math.round((value / KG_TO_POUNDS) * 10000) / 10000;
}

export function formatWeight(value: number, unit = 'kg'): string {
  if (!Number.isFinite(value)) {
    throw new RangeError('value must be finite');
  }
  return `${value.toFixed(2)} ${unit}`;
}

export function weightBand(value: number): string {
  if (value < 1) return 'light';
  if (value <= 25) return 'medium';
  if (value <= 100) return 'heavy';
  return 'freight';
}
