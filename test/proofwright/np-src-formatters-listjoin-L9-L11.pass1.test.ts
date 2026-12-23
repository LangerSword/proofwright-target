import { describe, expect, it } from 'vitest';
import { joinWithOr } from '../../src/formatters/listJoin';

describe('joinWithOr (src/formatters/listJoin.ts lines 9-11)', () => {
  it('returns an empty string for an empty list', () => {
    expect(joinWithOr([])).toBe('');
  });

  it('returns the sole item unchanged for a one-item list', () => {
    expect(joinWithOr(['apple'])).toBe('apple');
    expect(joinWithOr([''])).toBe('');
    expect(joinWithOr(['a, b'])).toBe('a, b');
  });

  it('joins two items with " or " and no comma', () => {
    expect(joinWithOr(['red', 'blue'])).toBe('red or blue');
  });

  it('joins three or more items with commas before the final " or "', () => {
    expect(joinWithOr(['a', 'b', 'c'])).toBe('a, b or c');
    expect(joinWithOr(['one', 'two', 'three', 'four'])).toBe(
      'one, two, three or four',
    );
  });

  it('preserves item order and exact duplicate values', () => {
    expect(joinWithOr(['x', 'x'])).toBe('x or x');
    expect(joinWithOr(['z', 'a', 'z', 'b'])).toBe('z, a, z or b');
  });
});
