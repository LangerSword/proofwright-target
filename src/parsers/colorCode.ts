export function parseHexColor(input: string): { r: number; g: number; b: number } | null {
  const match = /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/.exec(input.trim());
  if (match === null) return null;
  return { r: Number.parseInt(match[1], 16), g: Number.parseInt(match[2], 16), b: Number.parseInt(match[3], 16) };
}

export function formatRgbTriplet(r: number, g: number, b: number): string {
  return `rgb(${r}, ${g}, ${b})`;
}

export function hexColorBrightness(input: string): number {
  const color = parseHexColor(input);
  if (color === null) {
    return -1;
  }
  return Math.round(0.299 * color.r + 0.587 * color.g + 0.114 * color.b);
}

export function isDarkHexColor(input: string): boolean {
  const brightness = hexColorBrightness(input);
  return brightness >= 0 && brightness < 128;
}
