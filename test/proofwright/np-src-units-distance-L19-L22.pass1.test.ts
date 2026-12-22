import { describe, expect, it } from 'vitest';
import { distanceBand } from '../../src/units/distance';

describe('distanceBand boundary coverage', () => {
  it('line 19: value < 1 returns short, boundary 1 is not short', () => {
    expect(distanceBand(0.999)).toBe('short');
    expect(distanceBand(0)).toBe('short');
    expect(distanceBand(-5)).toBe('short');
    expect(distanceBand(1)).toBe('local');
  });

  it('line 20: value <= 10 returns local, boundary 10 and 10.0001 differ', () => {
    expect(distanceBand(9)).toBe('local');
    expect(distanceBand(10)).toBe('local');
    expect(distanceBand(10.0001)).toBe('regional');
  });

  it('line 21: value <= 100 returns regional, boundary 100 and 100.0001 differ', () => {
    expect(distanceBand(99)).toBe('regional');
    expect(distanceBand(100)).toBe('regional');
    expect(distanceBand(100.0001)).toBe('long');
  });

  it('line 22: fallthrough returns long above 100', () => {
    expect(distanceBand(101)).toBe('long');
    expect(distanceBand(1000)).toBe('long');
  });
});
