export function joinWithAnd(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

export function joinWithOr(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  return `${items.slice(0, -1).join(', ')} or ${items[items.length - 1]}`;
}

export function joinWithPipe(items: string[], limit = 3): string {
  if (items.length === 0) {
    return '';
  }
  if (limit <= 0) {
    return items.join('|');
  }
  return items.slice(0, limit).join('|');
}
