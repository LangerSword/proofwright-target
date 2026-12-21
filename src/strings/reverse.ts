export function reverseChars(input: string): string {
  return input.split('').reverse().join('');
}

export function reverseWords(input: string): string {
  return input.trim().split(/\s+/).filter((w) => w.length > 0).reverse().join(' ');
}

export function reverseEachWord(input: string): string {
  return input.split(' ').map((word) => reverseChars(word)).join(' ');
}

export function isReversedPair(a: string, b: string): boolean {
  return a.length > 0 && reverseChars(a) === b;
}
