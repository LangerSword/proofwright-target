export function levenshteinDistance(a: string, b: string): number {
  const rows = a.length + 1;
  const cols = b.length + 1;
  let previous = Array.from({ length: cols }, (_, i) => i);
  for (let i = 1; i < rows; i += 1) {
    const current = [i];
    for (let j = 1; j < cols; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + cost);
    }
    previous = current;
  }
  return previous[cols - 1];
}

export function similarityRatio(a: string, b: string): number {
  const longest = Math.max(a.length, b.length);
  if (longest === 0) return 1;
  return Math.round((1 - levenshteinDistance(a, b) / longest) * 100) / 100;
}

export function isCloseMatch(a: string, b: string, maxDistance = 2): boolean {
  return levenshteinDistance(a, b) <= maxDistance;
}

export function editBand(distance: number, length: number): string {
  if (length === 0) return 'empty';
  const ratio = distance / length;
  if (ratio <= 0.1) return 'close';
  if (ratio <= 0.4) return 'near';
  return 'far';
}
