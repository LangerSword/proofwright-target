export function roundHalfUp(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function roundHalfEven(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  const scaled = value * factor;
  const floor = Math.floor(scaled);
  const diff = scaled - floor;
  if (Math.abs(diff - 0.5) < 1e-9) {
    return (floor % 2 === 0 ? floor : floor + 1) / factor;
  }
  return Math.round(scaled) / factor;
}

export function roundToNearest(value: number, step: number): number {
  if (step <= 0) throw new RangeError('step must be positive');
  return Math.round(value / step) * step;
}

export function floorToStep(value: number, step: number): number {
  if (step <= 0) throw new RangeError('step must be positive');
  return Math.floor(value / step) * step;
}
