import { describe, expect, it } from 'vitest';
import { lastChunk } from '../../src/collections/chunk';

describe('lastChunk (src/collections/chunk.ts lines 15-17)', () => {
  it('returns [] for an empty array with size 1 (items.length === 0 boundary)', () => {
    expect(lastChunk([], 1)).toEqual([]);
  });

  it('returns [] for an empty array with size 100 and does not validate size (early return)', () => {
    expect(lastChunk([], 100)).toEqual([]);
  });

  it('returns [] for an empty array even with size 0 or negative (early return precedes size check)', () => {
    expect(lastChunk([], 0)).toEqual([]);
    expect(lastChunk([], -5)).toEqual([]);
  });

  it('returns the single chunk for a one-element array (boundary just above empty)', () => {
    expect(lastChunk([1], 1)).toEqual([1]);
    expect(lastChunk([1], 10)).toEqual([1]);
  });

  it('returns the single last element when size is 1', () => {
    expect(lastChunk([1, 2, 3], 1)).toEqual([3]);
  });

  it('returns the whole array as one chunk when size equals items.length', () => {
    expect(lastChunk([1, 2, 3], 3)).toEqual([1, 2, 3]);
  });

  it('returns the whole array as one chunk when size exceeds items.length', () => {
    expect(lastChunk([1, 2, 3], 10)).toEqual([1, 2, 3]);
  });

  it('returns the last chunk at exact even division boundary (count - 1 index)', () => {
    expect(lastChunk([1, 2, 3, 4], 2)).toEqual([3, 4]);
  });

  it('returns the trailing partial chunk when items.length is one past a chunk boundary', () => {
    expect(lastChunk([1, 2, 3], 2)).toEqual([3]);
    expect(lastChunk([1, 2, 3, 4, 5], 2)).toEqual([5]);
  });

  it('returns the trailing partial chunk one above an even division boundary', () => {
    expect(lastChunk([1, 2, 3, 4], 3)).toEqual([4]);
    expect(lastChunk([1, 2, 3, 4, 5, 6], 3)).toEqual([4, 5, 6]);
  });

  it('preserves element values and order for string arrays', () => {
    expect(lastChunk(['a', 'b', 'c', 'd', 'e'], 2)).toEqual(['e']);
    expect(lastChunk(['a', 'b', 'c', 'd'], 2)).toEqual(['c', 'd']);
  });

  it('throws RangeError with exact message when size is 0 on a non-empty array', () => {
    expect(() => lastChunk([1, 2, 3], 0)).toThrow(new RangeError('size must be positive'));
  });

  it('throws RangeError with exact message when size is negative on a non-empty array', () => {
    expect(() => lastChunk([1, 2, 3], -1)).toThrow(new RangeError('size must be positive'));
  });
});
