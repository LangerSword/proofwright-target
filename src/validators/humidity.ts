const HUMIDITY_MIN = 0;

const HUMIDITY_MAX = 100;

export function isValidHumidity(value: number): boolean {
  return Number.isFinite(value) && value >= HUMIDITY_MIN && value <= HUMIDITY_MAX;
}

export function clampHumidity(value: number): number {
  if (value < HUMIDITY_MIN) return HUMIDITY_MIN;
  if (value > HUMIDITY_MAX) return HUMIDITY_MAX;
  return value;
}

export function humidityBand(value: number): string {
  if (value < 30) return 'dry';
  if (value <= 60) return 'comfortable';
  if (value <= 80) return 'humid';
  return 'wet';
}

export function assertValidHumidity(value: number): number {
  if (!Number.isFinite(value) || value < HUMIDITY_MIN || value > HUMIDITY_MAX) {
    throw new RangeError('humidity out of range');
  }
  return value;
}

export function isHumidityBoundary(value: number): boolean {
  return value === HUMIDITY_MIN || value === HUMIDITY_MAX;
}
