import { describe, expect, it } from 'vitest';
import { triangleType } from '../../src/geometry/triangle';

describe('triangleType (src/geometry/triangle.ts lines 16-20)', () => {
  it('returns invalid when canFormTriangle is false (line 16 true branch)', () => {
    expect(triangleType(0, 3, 4)).toBe('invalid');
    expect(triangleType(3, 0, 4)).toBe('invalid');
    expect(triangleType(3, 4, 0)).toBe('invalid');
    expect(triangleType(-1, 3, 4)).toBe('invalid');
    expect(triangleType(1, 2, 3)).toBe('invalid');
    expect(triangleType(3, 1, 2)).toBe('invalid');
    expect(triangleType(2, 3, 1)).toBe('invalid');
    expect(triangleType(1, 1, 3)).toBe('invalid');
  });

  it('returns equilateral when all three sides are equal (line 18 true branch)', () => {
    expect(triangleType(1, 1, 1)).toBe('equilateral');
    expect(triangleType(3, 3, 3)).toBe('equilateral');
    expect(triangleType(5, 5, 5)).toBe('equilateral');
  });

  it('returns isosceles when sides[0] === sides[1] only (line 19 first operand true)', () => {
    expect(triangleType(3, 3, 4)).toBe('isosceles');
    expect(triangleType(4, 3, 3)).toBe('isosceles');
    expect(triangleType(3, 4, 3)).toBe('isosceles');
    expect(triangleType(5, 5, 8)).toBe('isosceles');
  });

  it('returns isosceles when sides[1] === sides[2] only (line 19 second operand true)', () => {
    expect(triangleType(3, 4, 4)).toBe('isosceles');
    expect(triangleType(4, 4, 3)).toBe('isosceles');
    expect(triangleType(4, 3, 4)).toBe('isosceles');
    expect(triangleType(5, 8, 8)).toBe('isosceles');
  });

  it('returns scalene when no sides are equal (line 20)', () => {
    expect(triangleType(3, 4, 5)).toBe('scalene');
    expect(triangleType(5, 3, 4)).toBe('scalene');
    expect(triangleType(2, 3, 4)).toBe('scalene');
    expect(triangleType(6, 7, 8)).toBe('scalene');
  });

  it('sorts unsorted input before classifying (line 17)', () => {
    expect(triangleType(5, 4, 3)).toBe('scalene');
    expect(triangleType(4, 3, 5)).toBe('scalene');
    expect(triangleType(4, 3, 3)).toBe('isosceles');
    expect(triangleType(3, 4, 3)).toBe('isosceles');
    expect(triangleType(3, 3, 4)).toBe('isosceles');
    expect(triangleType(3, 3, 3)).toBe('equilateral');
  });

  it('handles the strict triangle-inequality boundary a + b === c as invalid', () => {
    expect(triangleType(1, 2, 3)).toBe('invalid');
    expect(triangleType(3, 2, 1)).toBe('invalid');
    expect(triangleType(2, 3, 5)).toBe('invalid');
    expect(triangleType(2, 2, 4)).toBe('invalid');
    expect(triangleType(2, 4, 4)).toBe('isosceles');
  });
});
