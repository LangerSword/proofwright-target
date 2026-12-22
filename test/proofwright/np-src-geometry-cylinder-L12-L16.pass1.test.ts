import { describe, expect, it } from 'vitest';
import { cylinderTallness } from '../../src/geometry/cylinder';

describe('cylinderTallness (src/geometry/cylinder.ts lines 12-16)', () => {
  it('returns invalid when radius is at or below zero and height is positive', () => {
    expect(cylinderTallness(0, 10)).toBe('invalid');
    expect(cylinderTallness(-0.01, 10)).toBe('invalid');
    expect(cylinderTallness(-1, 10)).toBe('invalid');
  });

  it('returns invalid when height is at or below zero and radius is positive', () => {
    expect(cylinderTallness(10, 0)).toBe('invalid');
    expect(cylinderTallness(10, -0.01)).toBe('invalid');
    expect(cylinderTallness(10, -1)).toBe('invalid');
  });

  it('returns invalid when both radius and height are at or below zero', () => {
    expect(cylinderTallness(0, 0)).toBe('invalid');
    expect(cylinderTallness(-1, -1)).toBe('invalid');
    expect(cylinderTallness(0, -1)).toBe('invalid');
  });

  it('returns flat when the height/radius ratio is below 1', () => {
    expect(cylinderTallness(2, 1)).toBe('flat');
    expect(cylinderTallness(100, 99.99)).toBe('flat');
    expect(cylinderTallness(1, 0.999)).toBe('flat');
  });

  it('returns balanced at the exact ratio 1 boundary', () => {
    expect(cylinderTallness(1, 1)).toBe('balanced');
    expect(cylinderTallness(2, 2)).toBe('balanced');
    expect(cylinderTallness(0.5, 0.5)).toBe('balanced');
  });

  it('returns balanced immediately above ratio 1 and below ratio 2', () => {
    expect(cylinderTallness(100, 101)).toBe('balanced');
    expect(cylinderTallness(1, 1.01)).toBe('balanced');
    expect(cylinderTallness(100, 199.99)).toBe('balanced');
  });

  it('returns balanced at the exact ratio 2 boundary', () => {
    expect(cylinderTallness(1, 2)).toBe('balanced');
    expect(cylinderTallness(2, 4)).toBe('balanced');
    expect(cylinderTallness(0.5, 1)).toBe('balanced');
  });

  it('returns tall immediately above ratio 2', () => {
    expect(cylinderTallness(100, 200.01)).toBe('tall');
    expect(cylinderTallness(1, 2.01)).toBe('tall');
    expect(cylinderTallness(1, 3)).toBe('tall');
  });
});
