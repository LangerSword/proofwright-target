import { describe, expect, it } from 'vitest';
import { titleCase } from '../../src/strings/words';

describe('titleCase (src/strings/words.ts lines 8-15)', () => {
  it('lowercases then capitalizes each word and joins with single spaces', () => {
    expect(titleCase('hello world')).toBe('Hello World');
    expect(titleCase('HELLO WORLD')).toBe('Hello World');
    expect(titleCase('hELLO wORLD')).toBe('Hello World');
  });

  it('hits the word.length === 1 boundary exactly (<= true, < false)', () => {
    expect(titleCase('a')).toBe('A');
    expect(titleCase('A')).toBe('A');
    expect(titleCase('a b c')).toBe('A B C');
    expect(titleCase('i am a')).toBe('I Am A');
  });

  it('handles one-character neighbours below and above the boundary', () => {
    expect(titleCase('')).toBe('');
    expect(titleCase('ab')).toBe('Ab');
    expect(titleCase('1')).toBe('1');
    expect(titleCase('12')).toBe('12');
    expect(titleCase('x yz')).toBe('X Yz');
  });

  it('splits on runs of whitespace including leading and trailing whitespace', () => {
    expect(titleCase('   ')).toBe(' ');
    expect(titleCase(' hello ')).toBe(' Hello ');
    expect(titleCase('hello   world')).toBe('Hello World');
    expect(titleCase('foo\nbar\tbaz')).toBe('Foo Bar Baz');
  });

  it('only uppercases the first character of each whitespace-delimited word', () => {
    expect(titleCase('a-b c_d')).toBe('A-b C_d');
    expect(titleCase("don't stop")).toBe("Don't Stop");
  });
});
