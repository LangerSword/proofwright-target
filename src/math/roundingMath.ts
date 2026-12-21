export function roundToMultiple(value: number, step: number): number {
  if (step <= 0) throw new RangeError('step must be positive');
  return Math.round(value / step) * step;
}

export function ceilToMultiple(value: number, step: number): number {
  if (step <= 0) throw new RangeError('step must be positive');
  return Math.ceil(value / step) * step;
}

export function floorToMultiple(value: number, step: number): number {
  if (step <= 0) throw new RangeError('step must be positive');
  return Math.floor(value / step) * step;
}

export function snapToGrid(value: number, origin: number, step: number): number {
  if (step <= 0) return value;
  return origin + Math.round((value - origin) / step) * step;
}

export function isMultipleOf(value: number, step: number): boolean {
  return step > 0 && value % step === 0;
}
