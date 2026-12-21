export function coneVolume(radius: number, height: number): number {
  if (radius <= 0 || height <= 0) return 0;
  return Math.round(((Math.PI * radius ** 2 * height) / 3) * 100) / 100;
}

export function coneSlantHeight(radius: number, height: number): number {
  if (radius <= 0 || height <= 0) return 0;
  return Math.round(Math.sqrt(radius ** 2 + height ** 2) * 1000) / 1000;
}

export function coneSurfaceArea(radius: number, height: number): number {
  if (radius <= 0 || height <= 0) return 0;
  const slant = coneSlantHeight(radius, height);
  return Math.round(Math.PI * radius * (radius + slant) * 100) / 100;
}

export function isFlatCone(radius: number, height: number): boolean {
  return height > 0 && height < radius * 0.25;
}

export function coneRadiusFromSlant(slant: number, height: number): number | null {
  if (slant <= 0 || height <= 0 || height >= slant) return null;
  return Math.round(Math.sqrt(slant ** 2 - height ** 2) * 1000) / 1000;
}
