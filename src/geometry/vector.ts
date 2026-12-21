export interface Vec2 { x: number; y: number; }

export function vectorLength(v: Vec2): number {
  return Math.round(Math.sqrt(v.x * v.x + v.y * v.y) * 1000) / 1000;
}

export function dotProduct(a: Vec2, b: Vec2): number {
  return a.x * b.x + a.y * b.y;
}

export function crossProduct(a: Vec2, b: Vec2): number {
  return a.x * b.y - a.y * b.x;
}

export function normalizeVector(v: Vec2): Vec2 | null {
  const length = vectorLength(v);
  if (length === 0) return null;
  return { x: Math.round((v.x / length) * 1000) / 1000, y: Math.round((v.y / length) * 1000) / 1000 };
}

export function areOrthogonal(a: Vec2, b: Vec2): boolean {
  return dotProduct(a, b) === 0 && vectorLength(a) > 0 && vectorLength(b) > 0;
}

export function vectorAngleDegrees(a: Vec2, b: Vec2): number | null {
  const lengths = vectorLength(a) * vectorLength(b);
  if (lengths === 0) return null;
  const cosine = Math.min(1, Math.max(-1, dotProduct(a, b) / lengths));
  return Math.round((Math.acos(cosine) * 180) / Math.PI * 100) / 100;
}
