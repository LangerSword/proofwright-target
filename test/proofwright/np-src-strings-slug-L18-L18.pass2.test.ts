import { describe, expect, it } from 'vitest';
import { uniqueSlug } from '../../src/strings/slug';

describe('uniqueSlug', () => {
  it('returns the base when nothing is taken', () => {
    expect(uniqueSlug('post', [])).toBe('post');
    expect(uniqueSlug('post', ['comment', 'about'])).toBe('post');
  });

  it('appends -2 when the base is already taken', () => {
    expect(uniqueSlug('post', ['post'])).toBe('post-2');
  });

  it('increments past consecutive suffixes until a free slot is found', () => {
    expect(uniqueSlug('post', ['post', 'post-2'])).toBe('post-3');
    expect(uniqueSlug('post', ['post', 'post-2', 'post-3', 'post-4'])).toBe('post-5');
  });

  it('fills the first free numeric suffix even when later suffixes exist', () => {
    expect(uniqueSlug('post', ['post', 'post-3'])).toBe('post-2');
  });

  it('does not mutate the taken array', () => {
    const taken = ['post', 'post-2'];
    expect(uniqueSlug('post', taken)).toBe('post-3');
    expect(taken).toEqual(['post', 'post-2']);
  });
});
