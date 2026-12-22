import { describe, expect, it } from 'vitest';
import { initials } from '../../src/strings/words';

describe('initials (src/strings/words.ts lines 25-30)', () => {
  it('upper-cases the first character of each whitespace-separated word', () => {
    expect(initials('hello world')).toBe('HW');
    expect(initials('alpha beta gamma')).toBe('ABG');
    expect(initials('john Ronald REUEL tolkien')).toBe('JRRT');
  });

  it('handles single-character words including the length-1 boundary of the filter', () => {
    expect(initials('a')).toBe('A');
    expect(initials('a b c')).toBe('ABC');
  });

  it('trims surrounding whitespace before splitting', () => {
    expect(initials('  hello world  ')).toBe('HW');
    expect(initials('\tfoo bar\n')).toBe('FB');
  });

  it('collapses runs of spaces, tabs and newlines between words', () => {
    expect(initials('foo    bar')).toBe('FB');
    expect(initials('  one\ttwo\nthree  ')).toBe('OTT');
  });

  it('returns an empty string when there are no words after filtering', () => {
    expect(initials('')).toBe('');
    expect(initials('   ')).toBe('');
    expect(initials('\t\n')).toBe('');
  });

  it('keeps non-letter first characters and upper-cases accented letters', () => {
    expect(initials('3 blind mice')).toBe('3BM');
    expect(initials('élan vital')).toBe('ÉV');
  });
});
