export function triangleArea(base: number, height: number): number {
  if (base <= 0 || height <= 0) return 0;
  return Math.round(((base * height) / 2) * 100) / 100;
}

export function trianglePerimeter(a: number, b: number, c: number): number {
  if (a <= 0 || b <= 0 || c <= 0) return 0;
  return a + b + c;
}

export function canFormTriangle(a: number, b: number, c: number): boolean {
  return a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a;
}

export function triangleType(a: number, b: number, c: number): string {
  if (!canFormTriangle(a, b, c)) return 'invalid';
  const sides = [a, b, c].sort((x, y) => x - y);
  if (sides[0] === sides[2]) return 'equilateral';
  if (sides[0] === sides[1] || sides[1] === sides[2]) return 'isosceles';
  return 'scalene';
}

export function isRightTriangle(a: number, b: number, c: number): boolean {
  const sides = [a, b, c].sort((x, y) => x - y);
  if (sides[0] <= 0) return false;
  return Math.abs(sides[0] ** 2 + sides[1] ** 2 - sides[2] ** 2) < 1e-9;
}
