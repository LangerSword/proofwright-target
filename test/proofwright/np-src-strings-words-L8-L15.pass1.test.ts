import { describe, expect, it } from 'vitest';
import { titleCase } from '../../src/strings/words';

describe('titleCase (src/strings/words.ts lines 8-15)', () => {
  it('lowercases then capitalizes each multi-letter word', () => {
    expect(titleCase('HELLO WORLD')).toBe('Hello World');
    expect(titleCase('hELLO wORLD')).toBe('Hello World');
  });

  it('uppercases a single-letter word on the <= 1 boundary (length 1 true branch)', () => {
    expect(titleCase('a')).toBe('A');
    expect(titleCase('a b c')).toBe('A B C');
  });

  it('capitalizes a two-letter word on the > 1 boundary (length 2 false branch)', () => {
    expect(titleCase('ab')).toBe('Ab');
    expect(titleCase('a ab')).toBe('A Ab');
  });

  it('treats zero-length words from empty input via the <= 1 branch', () => {
    expect(titleCase('')).toBe('');
    expect(titleCase('   ')).toBe(' ');
  });

  it('splits on runs of whitespace and rejoins with single spaces', () => {
    expect(titleCase('  hello   world  ')).toBe(' Hello World ');
    expect(titleCase('hello\tworld\nfoo')).toBe('Hello World Foo');
  });

  it('preserves the pattern for mixed one-letter and multi-letter words', () => {
    expect(titleCase('a bc d efg')).toBe('A Bc D Efg');
    expect(titleCase('x YZ')).toBe('X Yz');
  });
});
