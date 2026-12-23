import { describe, expect, it } from 'vitest';
import { isRootPath } from '../../src/urls/normalizeUrl';

describe('isRootPath (src/urls/normalizeUrl.ts lines 15-16)', () => {
  // Line 15: trimmed = url.replace(/\/+$/, '') — boundary of empty input and all-slash input.
  it('returns true for the empty string (trimmed.length === 0 boundary)', () => {
    expect(isRootPath('')).toBe(true);
  });

  // Line 15/16: a single trailing slash is stripped to empty, so length === 0 decides true.
  it('returns true for "/" and multiple slashes (strips all trailing slashes to empty)', () => {
    expect(isRootPath('/')).toBe(true);
    expect(isRootPath('//')).toBe(true);
    expect(isRootPath('///')).toBe(true);
  });

  // Line 15: one slash below/above the non-empty boundary — a single non-slash character
  // remains after stripping, so length === 0 is false and the right operand `trimmed === '/'` is false.
  it('returns false for a non-empty path with no trailing slash', () => {
    expect(isRootPath('a')).toBe(false);
    expect(isRootPath('/a')).toBe(false);
    expect(isRootPath('a/b')).toBe(false);
  });

  // Line 15/16: trailing slashes stripped but remaining text stays non-empty → true-side of || not met;
  // kills mutations of the trailing-slash regex (e.g. removing `+` or the `$` anchor).
  it('returns false when trailing slashes are stripped but text remains', () => {
    expect(isRootPath('a/')).toBe(false);
    expect(isRootPath('a//')).toBe(false);
    expect(isRootPath('/a/')).toBe(false);
    expect(isRootPath('a/b/')).toBe(false);
  });

  // Line 15: `$` anchor — an internal slash-only suffix followed by text is not stripped.
  it('does not strip slashes that are not trailing', () => {
    expect(isRootPath('/a/b')).toBe(false);
    expect(isRootPath('a//b')).toBe(false);
    expect(isRootPath('//a')).toBe(false);
  });

  // Line 15: `+` quantifier — a single trailing slash is stripped too, not only doubled ones.
  it('strips a single trailing slash as well as runs of slashes', () => {
    expect(isRootPath('/a/')).toBe(false);
    expect(isRootPath('a/')).toBe(false);
    expect(isRootPath('/x/')).toBe(false);
  });

  // Line 15/16: whitespace is not a slash and is not stripped; length > 0 → false.
  it('returns false for non-slash characters such as whitespace or query markers', () => {
    expect(isRootPath(' ')).toBe(false);
    expect(isRootPath(' / ')).toBe(false);
    expect(isRootPath('?')).toBe(false);
  });
});
