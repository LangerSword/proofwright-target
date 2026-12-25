import { describe, expect, it } from 'vitest';
import { clampBytes } from '../../src/formatters/bytes';

describe('clampBytes (src/formatters/bytes.ts lines 32-33)', () => {
  it('returns 0 when max is exactly 0 even for negative bytes (line 32 <= at boundary)', () => {
    expect(clampBytes(-5, 0)).toBe(0);
    expect(clampBytes(-1, 0)).toBe(0);
    expect(clampBytes(0, 0)).toBe(0);
    expect(clampBytes(5, 0)).toBe(0);
  });

  it('returns 0 when max is negative (line 32 true branch)', () => {
    expect(clampBytes(-5, -1)).toBe(0);
    expect(clampBytes(5, -1)).toBe(0);
    expect(clampBytes(0, -1024)).toBe(0);
  });

  it('returns bytes unchanged when max is positive and bytes is below max (line 32 false)', () => {
    expect(clampBytes(-5, 1)).toBe(-5);
    expect(clampBytes(0, 1)).toBe(0);
    expect(clampBytes(99, 100)).toBe(99);
  });

  it('returns bytes unchanged when bytes is exactly equal to max (line 33 > at boundary, false path)', () => {
    expect(clampBytes(100, 100)).toBe(100);
    expect(clampBytes(1, 1)).toBe(1);
    expect(clampBytes(0, 0)).toBe(0);
  });

  it('clamps to max when bytes exceeds max by 1 (line 33 true path)', () => {
    expect(clampBytes(101, 100)).toBe(100);
    expect(clampBytes(2, 1)).toBe(1);
    expect(clampBytes(10 * 1024 * 1024 + 1, 10 * 1024 * 1024)).toBe(10 * 1024 * 1024);
  });
});
