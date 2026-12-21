const LATITUDE_MIN = -90;

const LATITUDE_MAX = 90;

export function isValidLatitude(value: number): boolean {
  return Number.isFinite(value) && value >= LATITUDE_MIN && value <= LATITUDE_MAX;
}

export function clampLatitude(value: number): number {
  if (value < LATITUDE_MIN) return LATITUDE_MIN;
  if (value > LATITUDE_MAX) return LATITUDE_MAX;
  return value;
}

export function latitudeBand(value: number): string {
  if (value < -60) return 'polar-south';
  if (value <= 0) return 'southern';
  if (value <= 60) return 'northern';
  return 'polar-north';
}

export function assertValidLatitude(value: number): number {
  if (!Number.isFinite(value) || value < LATITUDE_MIN || value > LATITUDE_MAX) {
    throw new RangeError('latitude out of range');
  }
  return value;
}

export function isLatitudeBoundary(value: number): boolean {
  return value === LATITUDE_MIN || value === LATITUDE_MAX;
}
