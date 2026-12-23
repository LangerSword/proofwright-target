import { describe, expect, it } from 'vitest';
import { isEvenlyChunked } from '../../src/collections/chunk';

describe('isEvenlyChunked (line 21: size > 0 && itemCount >= size && itemCount % size === 0)', () => {
  it('returns false when size is zero or negative, even if itemCount would divide evenly', () => {
    expect(isEvenlyChunked(0, 0)).toBe(false);
    expect(isEvenlyChunked(6, 0)).toBe(false);
    expect(isEvenlyChunked(8, -4)).toBe(false);
    expect(isEvenlyChunked(0, -4)).toBe(false);
  });

  it('pins the itemCount >= size boundary with exact multiples', () => {
    expect(isEvenlyChunked(4, 4)).toBe(true);
    expect(isEvenlyChunked(5, 4)).toBe(false);
    expect(isEvenlyChunked(3, 4)).toBe(false);
    expect(isEvenlyChunked(6, 6)).toBe(true);
    expect(isEvenlyChunked(5, 6)).toBe(false);
    expect(isEvenlyChunked(7, 6)).toBe(false);
  });

  it('pins the modulus arm for counts at or above size', () => {
    expect(isEvenlyChunked(8, 4)).toBe(true);
    expect(isEvenlyChunked(6, 4)).toBe(false);
    expect(isEvenlyChunked(7, 4)).toBe(false);
    expect(isEvenlyChunked(9, 4)).toBe(false);
    expect(isEvenlyChunked(12, 4)).toBe(true);
    expect(isEvenlyChunked(10, 5)).toBe(true);
    expect(isEvenlyChunked(11, 5)).toBe(false);
  });

  it('returns false for empty input at any positive size', () => {
    expect(isEvenlyChunked(0, 1)).toBe(false);
    expect(isEvenlyChunked(0, 3)).toBe(false);
    expect(isEvenlyChunked(0, 100)).toBe(false);
  });

  it('returns true for size 1 and any positive itemCount', () => {
    expect(isEvenlyChunked(1, 1)).toBe(true);
    expect(isEvenlyChunked(2, 1)).toBe(true);
    expect(isEvenlyChunked(7, 1)).toBe(true);
  });
});
