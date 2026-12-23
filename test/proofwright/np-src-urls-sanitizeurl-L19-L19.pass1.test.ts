import { describe, expect, it } from 'vitest';
import { hasUnsafePathSegment } from '../../src/urls/sanitizeUrl';

describe('hasUnsafePathSegment (src/urls/sanitizeUrl.ts line 19)', () => {
  it('returns true when a segment is exactly ..', () => {
    expect(hasUnsafePathSegment('..')).toBe(true);
    expect(hasUnsafePathSegment('a/../b')).toBe(true);
    expect(hasUnsafePathSegment('../path')).toBe(true);
  });

  it('returns true when a segment is exactly . and no segment is ..', () => {
    expect(hasUnsafePathSegment('.')).toBe(true);
    expect(hasUnsafePathSegment('a/./b')).toBe(true);
    expect(hasUnsafePathSegment('/.')).toBe(true);
  });

  it('returns false for empty and plain paths', () => {
    expect(hasUnsafePathSegment('')).toBe(false);
    expect(hasUnsafePathSegment('/')).toBe(false);
    expect(hasUnsafePathSegment('a/b/c')).toBe(false);
  });

  it('returns false for segments that merely contain dots', () => {
    expect(hasUnsafePathSegment('...')).toBe(false);
    expect(hasUnsafePathSegment('....')).toBe(false);
    expect(hasUnsafePathSegment('a..b')).toBe(false);
    expect(hasUnsafePathSegment('.hidden')).toBe(false);
    expect(hasUnsafePathSegment('hidden.')).toBe(false);
    expect(hasUnsafePathSegment('..a/a..')).toBe(false);
  });

  it('treats multiple slashes as empty segments, not unsafe ones', () => {
    expect(hasUnsafePathSegment('//a///b//')).toBe(false);
    expect(hasUnsafePathSegment('//..//')).toBe(true);
    expect(hasUnsafePathSegment('.//')).toBe(true);
  });

  it('checks every split segment, not just the first or last', () => {
    expect(hasUnsafePathSegment('a/b/../c')).toBe(true);
    expect(hasUnsafePathSegment('a/b/./c')).toBe(true);
    expect(hasUnsafePathSegment('../a')).toBe(true);
    expect(hasUnsafePathSegment('a/.')).toBe(true);
  });
});
