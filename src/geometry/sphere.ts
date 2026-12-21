export function sphereVolume(radius: number): number {
  if (radius <= 0) return 0;
  return Math.round((4 / 3) * Math.PI * radius ** 3 * 100) / 100;
}

export function sphereSurfaceArea(radius: number): number {
  if (radius <= 0) return 0;
  return Math.round(4 * Math.PI * radius ** 2 * 100) / 100;
}

export function sphereFitsInCube(radius: number, side: number): boolean {
  return radius > 0 && side >= radius * 2;
}

export function hemisphereVolume(radius: number): number {
  if (radius <= 0) return 0;
  return Math.round((sphereVolume(radius) / 2) * 100) / 100;
}

export function sphereRadiusFromVolume(volume: number): number | null {
  if (volume <= 0) return null;
  return Math.round(((3 * volume) / (4 * Math.PI)) ** (1 / 3) * 1000) / 1000;
}
