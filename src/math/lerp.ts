export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

export function inverseLerp(start: number, end: number, value: number): number | null {
  if (start === end) {
    return null;
  }
  return (value - start) / (end - start);
}

export function remap(value: number, inMin: number, inMax: number, outMin: number, outMax: number): number {
  if (inMin === inMax) return outMin;
  const t = (value - inMin) / (inMax - inMin);
  return outMin + t * (outMax - outMin);
}

export function isWithinLerp(t: number): boolean {
  return t >= 0 && t <= 1;
}
