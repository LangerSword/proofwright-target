import { describe, expect, it } from 'vitest';
import { isSamePoint } from '../../src/geometry/point';

describe('isSamePoint line 29 guard coverage', () => {
  it('returns true when both coordinates match', () => {
    expect(isSamePoint({ x: 3, y: -7 }, { x: 3, y: -7 })).toBe(true);
    expect(isSamePoint({ x: 0, y: 0 }, { x: 0, y: 0 })).toBe(true);
  });

  it('returns false when only the left operand is false (x differs, y matches)', () => {
    expect(isSamePoint({ x: 2, y: 5 }, { x: 1, y: 5 })).toBe(false);
  });

  it('returns false when only the right operand is false (x matches, y differs)', () => {
    expect(isSamePoint({ x: 4, y: 9 }, { x: 4, y: 8 })).toBe(false);
  });

  it('returns false when both operands are false (x and y differ)', () => {
    expect(isSamePoint({ x: 1, y: 2 }, { x: 3, y: 4 })).toBe(false);
  });

  it('treats negative zero and zero as equal coordinates', () => {
    expect(isSamePoint({ x: -0, y: -0 }, { x: 0, y: 0 })).toBe(true);
  });
});
