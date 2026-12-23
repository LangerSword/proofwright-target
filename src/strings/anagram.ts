export function sortLetters(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z]/g, '')
    .split('')
    .sort((a, b) => a.localeCompare(b))
    .join('');
}

export function isAnagram(a: string, b: string): boolean {
  const left = sortLetters(a);
  return left.length > 0 && left === sortLetters(b);
}

export function anagramGroupKey(input: string): string {
  const letters = sortLetters(input);
  return letters.length === 0 ? '' : letters;
}

export function sharedLetterCount(a: string, b: string): number {
  const counts = new Map<string, number>();
  for (const char of sortLetters(a)) counts.set(char, (counts.get(char) ?? 0) + 1);
  let shared = 0;
  for (const char of sortLetters(b)) {
    const available = counts.get(char) ?? 0;
    if (available > 0) {
      shared += 1;
      counts.set(char, available - 1);
    }
  }
  return shared;
}

export function isExactAnagram(a: string, b: string): boolean {
  return a !== b && isAnagram(a, b);
}
