export function pluralize(word: string, count: number, plural?: string): string {
  if (count === 1) return word;
  if (plural !== undefined) return plural;
  if (word.endsWith('y') && word.length > 1) return `${word.slice(0, -1)}ies`;
  if (word.endsWith('s') || word.endsWith('x') || word.endsWith('ch')) return `${word}es`;
  return `${word}s`;
}

export function formatCountLabel(word: string, count: number): string {
  return `${count} ${pluralize(word, count)}`;
}

export function isPluralForm(word: string): boolean {
  if (word.length < 3) return false;
  return word.endsWith('s') || word.endsWith('ies');
}

export function pluralKind(word: string, count: number): string {
  if (count < 0) return 'invalid';
  if (count === 0) return 'zero';
  if (count === 1) return 'singular';
  return pluralize(word, count).endsWith('s') ? 'plural' : 'invariant';
}

export function isIrregularPlural(word: string, plural: string): boolean {
  return word !== plural && (plural.endsWith('en') || plural.endsWith('ren'));
}
