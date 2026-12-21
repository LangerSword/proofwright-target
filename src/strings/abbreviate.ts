export function acronym(input: string): string {
  return input
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0)
    .map((word) => word[0].toUpperCase())
    .join('');
}

export function abbreviatePhrase(input: string, maxLength = 12): string {
  if (input.length <= maxLength) return input;
  const words = input.trim().split(/\s+/).filter((w) => w.length > 0);
  if (words.length <= 1) return `${input.slice(0, Math.max(0, maxLength - 1))}…`;
  return `${words[0]}…`;
}

export function truncateWords(input: string, count: number): string {
  const words = input.trim().split(/\s+/).filter((w) => w.length > 0);
  if (words.length <= count) return words.join(' ');
  return `${words.slice(0, count).join(' ')}…`;
}

export function isAcronymLike(input: string): boolean {
  return input.length >= 2 && input === input.toUpperCase() && !input.includes(' ');
}
