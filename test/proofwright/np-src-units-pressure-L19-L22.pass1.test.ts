import { describe, expect, it } from 'vitest';
import { pressureBand } from '../../src/units/pressure';

describe('pressureBand (src/units/pressure.ts lines 19-22)', () => {
  it('returns low strictly below 80 (boundary 80 excluded)', () => {
    expect(pressureBand(79)).toBe('low');
    expect(pressureBand(79.999)).toBe('low');
    expect(pressureBand(-1)).toBe('low');
    expect(pressureBand(0)).toBe('low');
  });

  it('crosses the value < 80 boundary at exactly 80', () => {
    expect(pressureBand(80)).toBe('normal');
    expect(pressureBand(80.001)).toBe('normal');
    expect(pressureBand(81)).toBe('normal');
  });

  it('returns normal at and below 100, strictly above 80', () => {
    expect(pressureBand(99)).toBe('normal');
    expect(pressureBand(99.999)).toBe('normal');
    expect(pressureBand(100)).toBe('normal');
  });

  it('crosses the value <= 100 boundary at 100.001', () => {
    expect(pressureBand(100.001)).toBe('high');
    expect(pressureBand(101)).toBe('high');
  });

  it('returns high below and at 140, strictly above 100', () => {
    expect(pressureBand(139)).toBe('high');
    expect(pressureBand(139.999)).toBe('high');
    expect(pressureBand(140)).toBe('high');
  });

  it('crosses the value <= 140 boundary at 140.001', () => {
    expect(pressureBand(140.001)).toBe('critical');
    expect(pressureBand(141)).toBe('critical');
    expect(pressureBand(1000)).toBe('critical');
  });
});
