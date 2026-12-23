import { describe, expect, it } from 'vitest';
import { isSlug } from '../../src/strings/slug';

describe('isSlug (src/strings/slug.ts line 18)', () => {
  it('returns false for the empty string (length boundary 0)', () => {
    expect(isSlug('')).toBe(false);
  });

  it('returns true for a single-character slug (length boundary 1)', () => {
    expect(isSlug('a')).toBe(true);
    expect(isSlug('0')).toBe(true);
  });

  it('returns true for valid kebab-case slugs', () => {
    expect(isSlug('abc')).toBe(true);
    expect(isSlug('a-b')).toBe(true);
    expect(isSlug('hello-world-2')).toBe(true);
  });

  it('returns false when length > 0 but the pattern does not match (left-true only)', () => {
    expect(isSlug('A')).toBe(false);
    expect(isSlug('Hello')).toBe(false);
    expect(isSlug('a_b')).toBe(false);
    expect(isSlug('a b')).toBe(false);
    expect(isSlug('-a')).toBe(false);
    expect(isSlug('a-')).toBe(false);
    expect(isSlug('a--b')).toBe(false);
  });

  it('still returns false for the empty string (left false, right false -> && flip stays false, || flip stays false)', () => {
    expect(isSlug('')).toBe(false);
  });
});
