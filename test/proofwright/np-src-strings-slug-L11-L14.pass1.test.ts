import { describe, expect, it } from 'vitest';
import { uniqueSlug } from '../../src/strings/slug';

describe('uniqueSlug (src/strings/slug.ts lines 11-14)', () => {
  it('returns base when taken is empty, even for empty base', () => {
    expect(uniqueSlug('post', [])).toBe('post');
    expect(uniqueSlug('', [])).toBe('');
  });

  it('returns base when taken is non-empty and does not include base', () => {
    expect(uniqueSlug('post', ['other'])).toBe('post');
    expect(uniqueSlug('post', ['post-2', 'post-3'])).toBe('post');
    expect(uniqueSlug('', ['x'])).toBe('');
  });

  it('does not treat an empty string in taken as including a non-empty base', () => {
    expect(uniqueSlug('post', [''])).toBe('post');
  });

  it('returns base-2 when base is taken and base-2 is free', () => {
    expect(uniqueSlug('post', ['post'])).toBe('post-2');
    expect(uniqueSlug('post', ['post', 'other'])).toBe('post-2');
  });

  it('increments past consecutive taken suffixes starting at 2', () => {
    expect(uniqueSlug('post', ['post', 'post-2'])).toBe('post-3');
    expect(uniqueSlug('post', ['post', 'post-2', 'post-3'])).toBe('post-4');
    expect(uniqueSlug('post', ['post-3', 'post-2', 'post'])).toBe('post-4');
  });

  it('uses the first free suffix when taken suffixes have a gap', () => {
    expect(uniqueSlug('post', ['post', 'post-3'])).toBe('post-2');
    expect(uniqueSlug('post', ['post', 'post-2', 'post-4'])).toBe('post-3');
  });

  it('handles empty base with taken containing empty and suffixed entries', () => {
    expect(uniqueSlug('', [''])).toBe('-2');
    expect(uniqueSlug('', ['', '-2'])).toBe('-3');
  });

  it('is case-sensitive and exact-match only', () => {
    expect(uniqueSlug('post', ['Post'])).toBe('post');
    expect(uniqueSlug('post', ['posted'])).toBe('post');
  });
});
