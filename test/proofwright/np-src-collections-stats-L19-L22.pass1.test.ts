import { describe, expect, it } from 'vitest';
import { percentile } from '../../src/collections/stats';

describe('percentile (src/collections/stats.ts lines 19-22)', () => {
  it('returns null for an empty array (line 19)', () => {
    expect(percentile([], 50)).toBeNull();
    expect(percentile([], 0)).toBeNull();
    expect(percentile([], 100)).toBeNull();
  });

  it('sorts the input ascending before indexing (line 20)', () => {
    expect(percentile([30, 10, 20], 50)).toBe(20);
    expect(percentile([30, 10, 20], 100)).toBe(30);
  });

  it('does not mutate the caller input', () => {
    const values = [30, 10, 20];
    expect(percentile(values, 50)).toBe(20);
    expect(values).toEqual([30, 10, 20]);
  });

  it('uses ceil((p / 100) * length) - 1 as index', () => {
    const values = [1, 2, 3, 4];
    expect(percentile(values, 25)).toBe(1);
    expect(percentile(values, 50)).toBe(2);
    expect(percentile(values, 75)).toBe(3);
    expect(percentile(values, 100)).toBe(4);
  });

  it('handles a single-element array for every percentile', () => {
    expect(percentile([42], 0)).toBe(42);
    expect(percentile([42], 50)).toBe(42);
    expect(percentile([42], 100)).toBe(42);
  });

  it('clamps percentile 0 and negative values to the first element', () => {
    const values = [10, 20, 30];
    expect(percentile(values, 0)).toBe(10);
    expect(percentile(values, -1)).toBe(10);
    expect(percentile(values, -100)).toBe(10);
  });

  it('clamps percentile 100 and above to the last element', () => {
    const values = [10, 20, 30];
    expect(percentile(values, 100)).toBe(30);
    expect(percentile(values, 101)).toBe(30);
    expect(percentile(values, 250)).toBe(30);
  });

  it('handles fractional and non-integer percentiles via ceil', () => {
    const values = [10, 20, 30, 40, 50];
    // ceil(0.5 * 5) = 3 -> index 2
    expect(percentile(values, 50)).toBe(30);
    // ceil(0.01 * 5) = 1 -> index 0
    expect(percentile(values, 1)).toBe(10);
    // ceil(0.99 * 5) = 5 -> index 4
    expect(percentile(values, 99)).toBe(50);
  });

  it('handles duplicate and negative values in sorted order', () => {
    const values = [5, -10, 5, 0, -10];
    expect(percentile(values, 20)).toBe(-10);
    expect(percentile(values, 60)).toBe(0);
    expect(percentile(values, 80)).toBe(5);
    expect(percentile(values, 100)).toBe(5);
  });
});
