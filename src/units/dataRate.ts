const BYTES_TO_MBPS = 8 / 1000000;

export function bytesPerSecToMbps(bytes: number): number {
  return Math.round(bytes * BYTES_TO_MBPS * 1000) / 1000;
}

export function mbpsToBytesPerSec(mbps: number): number {
  return Math.round((mbps / BYTES_TO_MBPS) * 100) / 100;
}

export function formatMbps(mbps: number): string {
  if (!Number.isFinite(mbps)) {
    throw new RangeError('value must be finite');
  }
  return `${mbps.toFixed(1)} Mbps`;
}

export function rateBand(mbps: number): string {
  if (mbps < 1) return 'slow';
  if (mbps <= 10) return 'standard';
  if (mbps <= 100) return 'fast';
  return 'blazing';
}
