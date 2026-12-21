export function countWords(input: string): number {
  const trimmed = input.trim();
  if (trimmed.length === 0) return 0;
  return trimmed.split(/\s+/).length;
}

export function titleCase(input: string): string {
  return input
    .toLowerCase()
    .split(/\s+/)
    .map((word) => {
      if (word.length <= 1) return word.toUpperCase();
      return word[0].toUpperCase() + word.slice(1);
    })
    .join(' ');
}

export function camelCase(input: string): string {
  const words = input.trim().toLowerCase().split(/[\s_-]+/).filter((w) => w.length > 0);
  if (words.length === 0) return '';
  return words[0] + words.slice(1).map((word) => word[0].toUpperCase() + word.slice(1)).join('');
}

export function initials(input: string): string {
  return input
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0)
    .map((w) => w[0].toUpperCase())
    .join('');
}

export function exclaim(input: string): string {
  const trimmed = input.trim();
  if (trimmed.length === 0) return '!';
  return `${trimmed}!`;
}
