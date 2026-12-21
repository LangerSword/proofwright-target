const CM_TO_INCHES = 0.3937007874;

export function cmToInches(value: number): number {
  return Math.round(value * CM_TO_INCHES * 10000) / 10000;
}

export function inchesToCm(value: number): number {
  return Math.round((value / CM_TO_INCHES) * 10000) / 10000;
}

export function formatLength(value: number, unit = 'cm'): string {
  if (!Number.isFinite(value)) {
    throw new RangeError('value must be finite');
  }
  return `${value.toFixed(2)} ${unit}`;
}

export function lengthBand(value: number): string {
  if (value < 10) return 'small';
  if (value <= 100) return 'medium';
  if (value <= 300) return 'large';
  return 'oversize';
}
