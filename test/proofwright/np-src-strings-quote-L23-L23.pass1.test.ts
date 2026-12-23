import { describe, expect, it } from 'vitest';
import { hasEscapedQuote } from '../../src/strings/quote';

describe('hasEscapedQuote (src/strings/quote.ts line 23)', () => {
  it('returns true when input contains an escaped quote and is not quoted', () => {
    expect(hasEscapedQuote('a\\"b')).toBe(true);
    expect(hasEscapedQuote('\\"')).toBe(true);
    expect(hasEscapedQuote('start\\"middle')).toBe(true);
  });

  it('returns false when input contains an escaped quote inside outer double quotes', () => {
    expect(hasEscapedQuote('"a\\"b"')).toBe(false);
    expect(hasEscapedQuote('"\\""')).toBe(false);
    expect(hasEscapedQuote('"')).toBe(false);
  });

  it('returns false when input has no escaped quote regardless of quoting', () => {
    expect(hasEscapedQuote('abc')).toBe(false);
    expect(hasEscapedQuote('')).toBe(false);
    expect(hasEscapedQuote('ab"cd')).toBe(false);
    expect(hasEscapedQuote('""')).toBe(false);
    expect(hasEscapedQuote('"ab"')).toBe(false);
  });

  it('requires both the escaped-quote substring and the not-quoted condition', () => {
    expect(hasEscapedQuote('a\\"b')).toBe(true);
    expect(hasEscapedQuote('"a\\"b"')).toBe(false);
    expect(hasEscapedQuote('abc')).toBe(false);
    expect(hasEscapedQuote('ab"cd')).toBe(false);
  });
});
