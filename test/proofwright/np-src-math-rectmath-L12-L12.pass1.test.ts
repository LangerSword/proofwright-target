import { describe, expect, it } from 'vitest';
import { isSquare } from '../../src/math/rectMath';

describe('rectMath isSquare line 12', () => {
  it('returns true for a positive square', () => {
    expect(isSquare({ x: 0, y: 0, width: 1, height: 1 })).toBe(true);
    expect(isSquare({ x: 5, y: -3, width: 2.5, height: 2.5 })).toBe(true);
  });

  it('returns false on the width > 0 boundary at zero', () => {
    expect(isSquare({ x: 0, y: 0, width: 0, height: 0 })).toBe(false);
    expect(isSquare({ x: 1, y: 1, width: 0, height: 2 })).toBe(false);
  });

  it('returns false when width is positive but dimensions differ', () => {
    expect(isSquare({ x: 0, y: 0, width: 1, height: 2 })).toBe(false);
    expect(isSquare({ x: 0, y: 0, width: 2, height: 1 })).toBe(false);
  });

  it('returns false when widths and heights are equal but not positive', () => {
    expect(isSquare({ x: 0, y: 0, width: -1, height: -1 })).toBe(false);
    expect(isSquare({ x: 0, y: 0, width: -4, height: -4 })).toBe(false);
  });
});
