const UNITS = ['B', 'KB', 'MB', 'GB', 'TB'];

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < UNITS.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${value.toFixed(1)} ${UNITS[unit]}`;
}

export function formatBytesIEC(bytes: number): string {
  if (bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  const exp = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), 4);
  const value = bytes / 1024 ** exp;
  return `${value.toFixed(2)} ${['B', 'KiB', 'MiB', 'GiB', 'TiB'][exp]}`;
}

export function parseByteSize(input: string): number | null {
  const match = /^\s*(\d+(?:\.\d+)?)\s*(B|KB|MB|GB|KiB|MiB|GiB)\s*$/i.exec(input);
  if (match === null) return null;
  const value = Number(match[1]);
  const unit = match[2].toUpperCase();
  const factor = unit.startsWith('K') ? 1024 : unit.startsWith('M') ? 1024 ** 2 : unit.startsWith('G') ? 1024 ** 3 : 1;
  return Math.round(value * factor);
}

export function clampBytes(bytes: number, max: number): number {
  if (max <= 0) return 0;
  return bytes > max ? max : bytes;
}

export function isLargePayload(bytes: number): boolean {
  return bytes > 10 * 1024 * 1024;
}
