const OPACITY_MIN = 0;

const OPACITY_MAX = 1;

export function isValidOpacity(value: number): boolean {
  return Number.isFinite(value) && value >= OPACITY_MIN && value <= OPACITY_MAX;
}

export function clampOpacity(value: number): number {
  if (value < OPACITY_MIN) return OPACITY_MIN;
  if (value > OPACITY_MAX) return OPACITY_MAX;
  return value;
}

export function opacityBand(value: number): string {
  if (value < 0.25) return 'transparent';
  if (value <= 0.5) return 'translucent';
  if (value <= 0.75) return 'mostly-opaque';
  return 'opaque';
}

export function assertValidOpacity(value: number): number {
  if (!Number.isFinite(value) || value < OPACITY_MIN || value > OPACITY_MAX) {
    throw new RangeError('opacity out of range');
  }
  return value;
}

export function isOpacityBoundary(value: number): boolean {
  return value === OPACITY_MIN || value === OPACITY_MAX;
}
