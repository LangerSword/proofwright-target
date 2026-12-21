export function isValidPort(port: number): boolean {
  return Number.isInteger(port) && port >= 1 && port <= 65535;
}

export function parsePort(input: string): number | null {
  const trimmed = input.trim();
  if (trimmed.length === 0) return null;
  if (!/^\d+$/.test(trimmed)) return null;
  const port = Number(trimmed);
  if (port < 1 || port > 65535) return null;
  return port;
}

export function portRangeLabel(port: number): string {
  if (port < 1) return 'below-range';
  if (port > 65535) return 'above-range';
  return 'valid';
}

export function isPrivilegedPort(port: number): boolean {
  return port > 0 && port < 1024;
}
