export interface Rect { x: number; y: number; width: number; height: number; }

export function rectArea(rect: Rect): number {
  return Math.max(0, rect.width) * Math.max(0, rect.height);
}

export function rectPerimeter(rect: Rect): number {
  return 2 * (Math.max(0, rect.width) + Math.max(0, rect.height));
}

export function isSquare(rect: Rect): boolean {
  return rect.width > 0 && rect.width === rect.height;
}

export function rectsOverlap(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
}

export function rectCenter(rect: Rect): { x: number; y: number } {
  return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
}
