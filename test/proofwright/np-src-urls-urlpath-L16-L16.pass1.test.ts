import { describe, expect, it } from 'vitest';
import { isDeepUrl } from '../../src/urls/urlPath';

describe('isDeepUrl (src/urls/urlPath.ts line 16)', () => {
  it('returns true at the exact default boundary (depth 3 >= 3)', () => {
    expect(isDeepUrl('https://example.com/a/b/c')).toBe(true);
  });

  it('returns false immediately below the default boundary (depth 2 < 3)', () => {
    expect(isDeepUrl('https://example.com/a/b')).toBe(false);
  });

  it('returns false for depth 0 with the default minDepth', () => {
    expect(isDeepUrl('https://example.com')).toBe(false);
    expect(isDeepUrl('https://example.com/')).toBe(false);
  });

  it('returns true for deeper URLs with the default minDepth', () => {
    expect(isDeepUrl('https://example.com/a/b/c/d')).toBe(true);
  });

  it('returns true at the exact explicit minDepth boundary (3 >= 3)', () => {
    expect(isDeepUrl('https://example.com/a/b/c', 3)).toBe(true);
  });

  it('returns false immediately below the explicit minDepth boundary (2 < 3)', () => {
    expect(isDeepUrl('https://example.com/a/b', 3)).toBe(false);
  });

  it('returns true when minDepth is 0 and depth is 0 (0 >= 0)', () => {
    expect(isDeepUrl('https://example.com', 0)).toBe(true);
  });

  it('returns false when minDepth is 1 and depth is 0 (0 >= 1 is false)', () => {
    expect(isDeepUrl('https://example.com', 1)).toBe(false);
  });

  it('returns true at explicit minDepth 1 with depth 1', () => {
    expect(isDeepUrl('https://example.com/a', 1)).toBe(true);
  });

  it('returns true at exact minDepth 5 and false at minDepth 6', () => {
    expect(isDeepUrl('https://example.com/a/b/c/d/e', 5)).toBe(true);
    expect(isDeepUrl('https://example.com/a/b/c/d/e', 6)).toBe(false);
  });
});
