export function boxVolume(length: number, width: number, height: number): number {
  if (length <= 0 || width <= 0 || height <= 0) return 0;
  return Math.round(length * width * height * 100) / 100;
}

export function boxSurfaceArea(length: number, width: number, height: number): number {
  if (length <= 0 || width <= 0 || height <= 0) return 0;
  return Math.round(2 * (length * width + length * height + width * height) * 100) / 100;
}

export function boxDiagonal(length: number, width: number, height: number): number {
  return Math.round(Math.sqrt(length ** 2 + width ** 2 + height ** 2) * 1000) / 1000;
}

export function isCube(length: number, width: number, height: number): boolean {
  return length > 0 && length === width && width === height;
}

export function boxAspectBand(length: number, width: number, height: number): string {
  const longest = Math.max(length, width, height);
  const shortest = Math.min(length, width, height);
  if (shortest <= 0) return 'invalid';
  if (longest / shortest <= 2) return 'compact';
  if (longest / shortest <= 5) return 'elongated';
  return 'slender';
}

export function boxFitsInBox(aLength: number, aWidth: number, aHeight: number, bLength: number, bWidth: number, bHeight: number): boolean {
  return aLength <= bLength && aWidth <= bWidth && aHeight <= bHeight;
}
