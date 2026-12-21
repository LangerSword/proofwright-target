export function topN(values: number[], count: number): number[] {
  if (count <= 0) return [];
  return [...values].sort((a, b) => b - a).slice(0, count);
}

export function bottomN(values: number[], count: number): number[] {
  if (count <= 0) return [];
  return [...values].sort((a, b) => a - b).slice(0, count);
}

export function rankOf(values: number[], target: number): number {
  const sorted = [...values].sort((a, b) => b - a);
  return sorted.indexOf(target);
}

export function isTopPercentile(value: number, values: number[], percentile: number): boolean {
  const cutoff = topN(values, Math.max(1, Math.ceil((percentile / 100) * values.length)));
  return cutoff.length > 0 && value >= cutoff[cutoff.length - 1];
}
