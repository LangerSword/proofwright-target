import { describe, expect, it } from 'vitest';
import { clampBytes } from '../../src/formatters/bytes';

describe('clampBytes', () => {
  it('returns 0 when max is at the zero boundary', () => {
    expect(clampBytes(100, 0)).toBe(0);
    expect(clampBytes(0, 0)).toBe(0);
  });

  it('returns 0 when max is negative', () => {
    expect(clampBytes(100, -1)).toBe(0);
    expect(clampBytes(0, -5)).toBe(0);
  });

  it('clamps bytes strictly above max on the boundary and just above it', () => {
    expect(clampBytes(101, 100)).toBe(100);
    expect(clampBytes(1000, 999)).toBe(999);
  });

  it('returns bytes unchanged when bytes equals max', () => {
    expect(clampBytes(100, 100)).toBe(100);
    expect(clampBytes(1, 1)).toBe(1);
  });

  it('returns bytes unchanged when bytes is below max', () => {
    expect(clampBytes(99, 100)).toBe(99);
    expect(clampBytes(0, 1)).toBe(0);
  });

  it('does not treat a positive max of 1 as the non-positive branch', () => {
    expect(clampBytes(2, 1)).toBe(1);
  });
});
