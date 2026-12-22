import { describe, expect, it } from 'vitest';
import { yIntercept } from '../../src/geometry/line';

describe('yIntercept (src/geometry/line.ts lines 24-26)', () => {
  // Line 24: `if (m === null) return null;`
  it('line 24: returns null exactly when slope is null (a.x === b.x)', () => {
    expect(yIntercept({ x: 2, y: 3 }, { x: 2, y: 9 })).toBeNull();
    expect(yIntercept({ x: 2, y: 9 }, { x: 2, y: 3 })).toBeNull();
    expect(yIntercept({ x: 0, y: 0 }, { x: 0, y: 5 })).toBeNull();
    expect(yIntercept({ x: -4, y: 1 }, { x: -4, y: -7 })).toBeNull();
  });

  it('line 24: identical points have null slope and return null', () => {
    expect(yIntercept({ x: 7, y: 7 }, { x: 7, y: 7 })).toBeNull();
  });

  it('line 24 boundary: a.x differing from b.x by 1 is non-null and computes intercept', () => {
    // a.x = 2, b.x = 3 -> m = (6 - 4) / (3 - 2) = 2; intercept = 4 - 2 * 2 = 0
    expect(yIntercept({ x: 2, y: 4 }, { x: 3, y: 6 })).toBe(0);
    // a.x = 3, b.x = 2 -> m = (4 - 6) / (2 - 3) = 2; intercept = 6 - 2 * 3 = 0
    expect(yIntercept({ x: 3, y: 6 }, { x: 2, y: 4 })).toBe(0);
  });

  // Line 25: `return a.y - m * a.x;`
  it('line 25: computes a.y - m * a.x for positive slopes', () => {
    // a=(1,1), b=(3,3): m = 1 -> 1 - 1*1 = 0
    expect(yIntercept({ x: 1, y: 1 }, { x: 3, y: 3 })).toBe(0);
    // a=(2,3), b=(4,7): m = 2 -> 3 - 2*2 = -1
    expect(yIntercept({ x: 2, y: 3 }, { x: 4, y: 7 })).toBe(-1);
  });

  it('line 25: computes a.y - m * a.x for negative slopes', () => {
    // a=(1,5), b=(3,1): m = -2 -> 5 - (-2)*1 = 7
    expect(yIntercept({ x: 1, y: 5 }, { x: 3, y: 1 })).toBe(7);
    // a=(-2,3), b=(-4,7): m = -2 -> 3 - (-2)*(-2) = -1
    expect(yIntercept({ x: -2, y: 3 }, { x: -4, y: 7 })).toBe(-1);
  });

  it('line 25: handles zero slope (horizontal line) and zero x intercept origin', () => {
    // a=(5,4), b=(8,4): m = 0 -> 4 - 0*5 = 4
    expect(yIntercept({ x: 5, y: 4 }, { x: 8, y: 4 })).toBe(4);
    // a=(0,0), b=(1,1): m = 1 -> 0 - 1*0 = 0
    expect(yIntercept({ x: 0, y: 0 }, { x: 1, y: 1 })).toBe(0);
    // a=(0,-3), b=(2,1): m = 2 -> -3 - 2*0 = -3
    expect(yIntercept({ x: 0, y: -3 }, { x: 2, y: 1 })).toBe(-3);
  });

  it('line 25: exact binary fraction slope (0.5) yields exact intercept', () => {
    // a=(1,1), b=(5,3): m = (3-1)/(5-1) = 0.5 -> 1 - 0.5*1 = 0.5
    expect(yIntercept({ x: 1, y: 1 }, { x: 5, y: 3 })).toBe(0.5);
    // a=(-3,2), b=(1,4): m = 2/4 = 0.5 -> 2 - 0.5*(-3) = 3.5
    expect(yIntercept({ x: -3, y: 2 }, { x: 1, y: 4 })).toBe(3.5);
  });

  // Line 26: closing brace of yIntercept; pinned by the returned value on the non-null path.
  it('line 26: function returns the computed intercept rather than falling through', () => {
    // a=(0,5), b=(2,9): m = 2 -> 5 - 2*0 = 5
    expect(yIntercept({ x: 0, y: 5 }, { x: 2, y: 9 })).toBe(5);
    // a=(4,1), b=(6,7): m = 3 -> 1 - 3*4 = -11
    expect(yIntercept({ x: 4, y: 1 }, { x: 6, y: 7 })).toBe(-11);
  });
});
