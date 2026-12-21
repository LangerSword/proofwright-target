export function cylinderVolume(radius: number, height: number): number {
  if (radius <= 0 || height <= 0) return 0;
  return Math.round(Math.PI * radius ** 2 * height * 100) / 100;
}

export function cylinderSurfaceArea(radius: number, height: number): number {
  if (radius <= 0 || height <= 0) return 0;
  return Math.round((2 * Math.PI * radius * height + 2 * Math.PI * radius ** 2) * 100) / 100;
}

export function cylinderTallness(radius: number, height: number): string {
  if (radius <= 0 || height <= 0) return 'invalid';
  const ratio = height / radius;
  if (ratio < 1) return 'flat';
  if (ratio <= 2) return 'balanced';
  return 'tall';
}

export function cylinderFitsInCylinder(innerR: number, innerH: number, outerR: number, outerH: number): boolean {
  return innerR > 0 && innerH > 0 && innerR <= outerR && innerH <= outerH;
}
