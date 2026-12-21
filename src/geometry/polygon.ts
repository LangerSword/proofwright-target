export interface Point { x: number; y: number; }

export function polygonPerimeter(points: Point[]): number {
  if (points.length < 2) return 0;
  let total = 0;
  for (let i = 0; i < points.length; i += 1) {
    const next = points[(i + 1) % points.length];
    const dx = points[i].x - next.x;
    const dy = points[i].y - next.y;
    total += Math.sqrt(dx * dx + dy * dy);
  }
  return Math.round(total * 1000) / 1000;
}

export function polygonArea(points: Point[]): number {
  if (points.length < 3) return 0;
  let sum = 0;
  for (let i = 0; i < points.length; i += 1) {
    const next = points[(i + 1) % points.length];
    sum += points[i].x * next.y - next.x * points[i].y;
  }
  return Math.round((Math.abs(sum) / 2) * 1000) / 1000;
}

export function isAxisAlignedBox(points: Point[]): boolean {
  if (points.length !== 4) return false;
  const xs = new Set(points.map((p) => p.x));
  const ys = new Set(points.map((p) => p.y));
  return xs.size === 2 && ys.size === 2;
}

export function centroid(points: Point[]): Point | null {
  if (points.length === 0) return null;
  const x = points.reduce((total, p) => total + p.x, 0) / points.length;
  const y = points.reduce((total, p) => total + p.y, 0) / points.length;
  return { x, y };
}
