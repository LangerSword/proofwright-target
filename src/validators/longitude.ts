const LONGITUDE_MIN = -180;

const LONGITUDE_MAX = 180;

export function isValidLongitude(value: number): boolean {
  return Number.isFinite(value) && value >= LONGITUDE_MIN && value <= LONGITUDE_MAX;
}

export function clampLongitude(value: number): number {
  if (value < LONGITUDE_MIN) return LONGITUDE_MIN;
  if (value > LONGITUDE_MAX) return LONGITUDE_MAX;
  return value;
}

export function longitudeBand(value: number): string {
  if (value < -120) return 'far-west';
  if (value <= 0) return 'west';
  if (value <= 120) return 'east';
  return 'far-east';
}

export function assertValidLongitude(value: number): number {
  if (!Number.isFinite(value) || value < LONGITUDE_MIN || value > LONGITUDE_MAX) {
    throw new RangeError('longitude out of range');
  }
  return value;
}

export function isLongitudeBoundary(value: number): boolean {
  return value === LONGITUDE_MIN || value === LONGITUDE_MAX;
}
