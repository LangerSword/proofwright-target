import { describe, expect, it } from 'vitest';
import { isWithinRadius } from '../../src/geometry/point';

describe('isWithinRadius (src/geometry/point.ts lines 22-25)', () => {
  it('line 22 true arm: negative radius returns false before distance math', () => {
    expect(isWithinRadius({ x: 0, y: 0 }, { x: 0, y: 0 }, -1)).toBe(false);
    expect(isWithinRadius({ x: 0, y: 0 }, { x: 0, y: 0 }, -0.001)).toBe(false);
    expect(isWithinRadius({ x: 5, y: 7 }, { x: 5, y: 7 }, -1)).toBe(false);
  });

  it('line 22 false arm at radius boundary 0: continues to distance check', () => {
    expect(isWithinRadius({ x: 2, y: 3 }, { x: 2, y: 3 }, 0)).toBe(true);
    expect(isWithinRadius({ x: 2, y: 3 }, { x: 2.5, y: 3 }, 0)).toBe(false);
    expect(isWithinRadius({ x: 2, y: 3 }, { x: 2, y: 3.5 }, 0)).toBe(false);
    expect(isWithinRadius({ x: 0, y: 0 }, { x: 0, y: 0 }, -0)).toBe(true);
  });

  it('lines 23-24 compute dx and dy as point minus center', () => {
    expect(isWithinRadius({ x: 7, y: 1 }, { x: 2, y: 5 }, 7)).toBe(true);
    expect(isWithinRadius({ x: 2, y: 1 }, { x: 7, y: 5 }, 7)).toBe(true);
  });

  it('line 25 <= exact boundary: dx*dx + dy*dy === radius*radius is true', () => {
    expect(isWithinRadius({ x: 3, y: 4 }, { x: 0, y: 0 }, 5)).toBe(true);
    expect(isWithinRadius({ x: -3, y: -4 }, { x: 0, y: 0 }, 5)).toBe(true);
    expect(isWithinRadius({ x: 3, y: 0 }, { x: 0, y: 0 }, 3)).toBe(true);
    expect(isWithinRadius({ x: 0, y: 4 }, { x: 0, y: 0 }, 4)).toBe(true);
    expect(isWithinRadius({ x: 0, y: 0 }, { x: 0, y: 0 }, 0)).toBe(true);
  });

  it('line 25 neighbor outside: dx*dx + dy*dy just above radius*radius is false', () => {
    expect(isWithinRadius({ x: 3, y: 4 }, { x: 0, y: 0 }, 4)).toBe(false);
    expect(isWithinRadius({ x: 3, y: 1 }, { x: 0, y: 0 }, 3)).toBe(false);
    expect(isWithinRadius({ x: 5, y: 0.001 }, { x: 0, y: 0 }, 5)).toBe(false);
    expect(isWithinRadius({ x: 0, y: 0 }, { x: 0, y: 0 }, 0.5)).toBe(true);
  });
});
