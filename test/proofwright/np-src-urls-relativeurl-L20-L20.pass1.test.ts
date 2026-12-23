import { describe, expect, it } from 'vitest';
import { isParentRelative } from '../../src/urls/relativeUrl';

describe('isParentRelative (src/urls/relativeUrl.ts line 20)', () => {
  it('returns true for the exact ".." segment', () => {
    expect(isParentRelative('..')).toBe(true);
  });

  it('returns true for paths beginning with "../"', () => {
    expect(isParentRelative('../')).toBe(true);
    expect(isParentRelative('../a')).toBe(true);
    expect(isParentRelative('../a/b')).toBe(true);
    expect(isParentRelative('../../a')).toBe(true);
  });

  it('returns false for a single dot and dotted names that are not ".."', () => {
    expect(isParentRelative('.')).toBe(false);
    expect(isParentRelative('...')).toBe(false);
    expect(isParentRelative('.../a')).toBe(false);
    expect(isParentRelative('..a')).toBe(false);
    expect(isParentRelative('..file')).toBe(false);
  });

  it('returns false for relative and absolute paths not starting with ".."', () => {
    expect(isParentRelative('')).toBe(false);
    expect(isParentRelative('a')).toBe(false);
    expect(isParentRelative('./a')).toBe(false);
    expect(isParentRelative('a/..')).toBe(false);
    expect(isParentRelative('a/../b')).toBe(false);
    expect(isParentRelative('/../a')).toBe(false);
    expect(isParentRelative('/a/b')).toBe(false);
  });

  it('returns false for absolute URLs and protocol-relative URLs', () => {
    expect(isParentRelative('https://example.com/../a')).toBe(false);
    expect(isParentRelative('//example.com/..')).toBe(false);
  });
});
