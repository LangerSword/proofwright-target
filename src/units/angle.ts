const DEG_TO_RAD = Math.PI / 180;

export function degreesToRadians(degrees: number): number {
  return Math.round(degrees * DEG_TO_RAD * 1000000) / 1000000;
}

export function radiansToDegrees(radians: number): number {
  return Math.round((radians / DEG_TO_RAD) * 100) / 100;
}

export function formatAngle(value: number, unit = 'deg'): string {
  if (!Number.isFinite(value)) {
    throw new RangeError('value must be finite');
  }
  return `${value.toFixed(2)} ${unit}`;
}

export function normalizeAngle(degrees: number): number {
  const normalized = ((degrees % 360) + 360) % 360;
  return normalized === 360 ? 0 : normalized;
}
