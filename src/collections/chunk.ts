export function chunk<T>(items: T[], size: number): T[][] {
  if (size <= 0) throw new RangeError('size must be positive');
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

export function chunkCount(itemCount: number, size: number): number {
  if (itemCount <= 0) return 0;
  if (size <= 0) throw new RangeError('size must be positive');
  return Math.ceil(itemCount / size);
}

export function lastChunk<T>(items: T[], size: number): T[] {
  if (items.length === 0) return [];
  const count = chunk(items, size).length;
  return chunk(items, size)[count - 1];
}

export function isEvenlyChunked(itemCount: number, size: number): boolean {
  return size > 0 && itemCount >= size && itemCount % size === 0;
}
