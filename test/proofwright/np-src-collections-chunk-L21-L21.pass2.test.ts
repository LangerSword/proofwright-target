import { describe, expect, it } from 'vitest';
import { isEvenlyChunked } from '../../src/collections/chunk';

describe('isEvenlyChunked (src/collections/chunk.ts line 21)', () => {
  it('returns false at the size equality boundary size === 0', () => {
    expect(isEvenlyChunked(6, 0)).toBe(false);
    expect(isEvenlyChunked(1, 0)).toBe(false);
    expect(isEvenlyChunked(0, 0)).toBe(false);
  });

  it('returns false for negative sizes', () => {
    expect(isEvenlyChunked(6, -3)).toBe(false);
    expect(isEvenlyChunked(6, -1)).toBe(false);
  });

  it('returns true at the itemCount === size equality boundary', () => {
    expect(isEvenlyChunked(1, 1)).toBe(true);
    expect(isEvenlyChunked(3, 3)).toBe(true);
    expect(isEvenlyChunked(10, 10)).toBe(true);
  });

  it('returns true for exact multiples greater than size', () => {
    expect(isEvenlyChunked(6, 3)).toBe(true);
    expect(isEvenlyChunked(12, 4)).toBe(true);
  });

  it('returns false when itemCount is one below or one above a multiple', () => {
    expect(isEvenlyChunked(2, 3)).toBe(false);
    expect(isEvenlyChunked(5, 3)).toBe(false);
    expect(isEvenlyChunked(7, 3)).toBe(false);
    expect(isEvenlyChunked(13, 4)).toBe(false);
  });
});
