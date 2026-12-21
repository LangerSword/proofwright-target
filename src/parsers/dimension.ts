export interface Dimension { width: number; height: number; }

export function parseDimension(input: string): Dimension | null {
  const match = /^(\d+(?:\.\d+)?)\s*[xX]\s*(\d+(?:\.\d+)?)$/.exec(input.trim());
  if (match === null) return null;
  return { width: Number(match[1]), height: Number(match[2]) };
}

export function formatDimension(dim: Dimension): string {
  return `${dim.width}x${dim.height}`;
}

export function dimensionArea(dim: Dimension): number {
  return Math.round(dim.width * dim.height * 100) / 100;
}

export function parseDimensionArea(input: string): number {
  const dim = parseDimension(input);
  if (dim === null) {
    return 0;
  }
  return Math.round(dim.width * dim.height * 100) / 100;
}
