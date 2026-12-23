import { describe, expect, it } from 'vitest';
import { camelCase } from '../../src/strings/words';

describe('camelCase (src/strings/words.ts lines 19-21)', () => {
  it('returns empty string when there are no words (words.length === 0 boundary)', () => {
    expect(camelCase('')).toBe('');
    expect(camelCase('   ')).toBe('');
    expect(camelCase('\t\n  ')).toBe('');
  });

  it('returns empty string when input contains only separators', () => {
    expect(camelCase('---')).toBe('');
    expect(camelCase('___')).toBe('');
    expect(camelCase('- _ -')).toBe('');
  });

  it('returns a single lowercased word unchanged when words.length === 1', () => {
    expect(camelCase('hello')).toBe('hello');
    expect(camelCase('HELLO')).toBe('hello');
    expect(camelCase('a')).toBe('a');
    expect(camelCase('  word  ')).toBe('word');
  });

  it('filters out empty segments from repeated, leading and trailing separators', () => {
    expect(camelCase('hello-world')).toBe('helloWorld');
    expect(camelCase('hello--world')).toBe('helloWorld');
    expect(camelCase('-hello_world-')).toBe('helloWorld');
    expect(camelCase('  hello   world  ')).toBe('helloWorld');
  });

  it('keeps one-letter words and uppercases them after the first (length > 0 boundary)', () => {
    expect(camelCase('a b')).toBe('aB');
    expect(camelCase('a b c')).toBe('aBC');
    expect(camelCase('x-y')).toBe('xY');
    expect(camelCase('hello a world')).toBe('helloAWorld');
  });

  it('lowercases all words before joining', () => {
    expect(camelCase('Hello World Again')).toBe('helloWorldAgain');
    expect(camelCase('FOO_BAR_BAZ')).toBe('fooBarBaz');
    expect(camelCase('  HTTP  Server  ')).toBe('httpServer');
  });

  it('preserves digits inside words and in later slots', () => {
    expect(camelCase('foo2bar')).toBe('foo2bar');
    expect(camelCase('foo 2 bar')).toBe('foo2Bar');
  });
});
