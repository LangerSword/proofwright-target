export interface Point { x: number; y: number; }

export function slope(a: Point, b: Point): number | null {
  if (a.x === b.x) return null;
  return (b.y - a.y) / (b.x - a.x);
}

export function areParallel(slopeA: number | null, slopeB: number | null): boolean {
  return slopeA === slopeB;
}

export function arePerpendicular(slopeA: number | null, slopeB: number | null): boolean {
  if (slopeA === null || slopeB === null) return false;
  return slopeA * slopeB === -1;
}

export function interpolateY(a: Point, b: Point, x: number): number | null {
  const m = slope(a, b);
  if (m === null) return null;
  return a.y + m * (x - a.x);
}

export function yIntercept(a: Point, b: Point): number | null {
  const m = slope(a, b);
  if (m === null) return null;
  return a.y - m * a.x;
}
