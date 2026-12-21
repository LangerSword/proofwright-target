const KPA_TO_PSI = 0.1450377377;

export function kpaToPsi(value: number): number {
  return Math.round(value * KPA_TO_PSI * 10000) / 10000;
}

export function psiToKpa(value: number): number {
  return Math.round((value / KPA_TO_PSI) * 10000) / 10000;
}

export function formatPressure(value: number, unit = 'kPa'): string {
  if (!Number.isFinite(value)) {
    throw new RangeError('value must be finite');
  }
  return `${value.toFixed(2)} ${unit}`;
}

export function pressureBand(value: number): string {
  if (value < 80) return 'low';
  if (value <= 100) return 'normal';
  if (value <= 140) return 'high';
  return 'critical';
}
