export function formatPercent(ratio: number, decimals = 1): string {
  const clamped = Math.max(0, Math.min(1, ratio));
  const scaled = clamped * 100;
  return `${scaled.toFixed(decimals)}%`;
}

export function formatBasisPoints(bps: number): string {
  if (bps < 0) return '0.0%';
  return `${(bps / 100).toFixed(1)}%`;
}

export function parsePercent(input: string): number | null {
  const trimmed = input.trim();
  if (!trimmed.endsWith('%')) {
    return null;
  }
  const value = Number(trimmed.slice(0, -1));
  return Number.isFinite(value) ? value / 100 : null;
}

export function formatPercentSigned(ratio: number): string {
  if (ratio > 0) return `+${formatPercent(ratio)}`;
  if (ratio < 0) return formatPercent(ratio);
  return '0%';
}

export function percentBand(ratio: number): string {
  if (ratio < 0) return 'negative';
  if (ratio === 0) return 'zero';
  if (ratio <= 0.5) return 'low';
  if (ratio <= 1) return 'high';
  return 'overflow';
}
