import { describe, expect, it } from 'vitest';
import { quoteKind } from '../../src/strings/quote';

describe('quoteKind (src/strings/quote.ts lines 17-19)', () => {
  it('returns double for double-quoted strings', () => {
    expect(quoteKind('""')).toBe('double');
    expect(quoteKind('"a"')).toBe('double');
    expect(quoteKind('"say \\"hi\\""')).toBe('double');
  });

  it('returns single only for strings of length >= 2 that start and end with a single quote', () => {
    expect(quoteKind("''")).toBe('single');
    expect(quoteKind("'a'" )).toBe('single');
    expect(quoteKind("'single'")).toBe('single');
  });

  it('returns none for empty and single-character quote inputs', () => {
    expect(quoteKind('')).toBe('none');
    expect(quoteKind("'")).toBe('none');
    expect(quoteKind('"')).toBe('none');
  });

  it('returns none when only one of the single-quote ends matches', () => {
    expect(quoteKind("'a")).toBe('none');
    expect(quoteKind("a'")).toBe('none');
  });

  it('returns none when only one of the double-quote ends matches', () => {
    expect(quoteKind('"a')).toBe('none');
    expect(quoteKind('a"')).toBe('none');
  });

  it('classifies strings containing both quote characters by their outer delimiters', () => {
    expect(quoteKind('"it\'s"')).toBe('double');
    expect(quoteKind("'say \"hi\"'")).toBe('single');
    expect(quoteKind('"a\'')).toBe('none');
    expect(quoteKind("'a\"")).toBe('none');
    expect(quoteKind('it\'s "quoted"')).toBe('none');
  });
});
