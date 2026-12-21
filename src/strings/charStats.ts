export function countVowels(input: string): number {
  const matches = input.toLowerCase().match(/[aeiou]/g);
  return matches === null ? 0 : matches.length;
}

export function countConsonants(input: string): number {
  const matches = input.toLowerCase().match(/[b-df-hj-np-tv-z]/g);
  return matches === null ? 0 : matches.length;
}

export function charFrequency(input: string): Record<string, number> {
  const freq: Record<string, number> = {};
  for (const char of input.toLowerCase()) {
    if (char !== ' ') freq[char] = (freq[char] ?? 0) + 1;
  }
  return freq;
}

export function letterDensity(input: string): number {
  const letters = input.replace(/[^a-zA-Z]/g, '').length;
  return input.length === 0 ? 0 : Math.round((letters / input.length) * 100) / 100;
}
