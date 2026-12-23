import { describe, expect, it } from 'vitest';
import { duplicatesBy, hasDuplicates } from '../../src/collections/uniqueBy';

describe('hasDuplicates (src/collections/uniqueBy.ts line 30)', () => {
  it('returns exactly false when duplicate count is 0 (boundary: empty input)', () => {
    expect(hasDuplicates([], (value: number) => value)).toBe(false);
  });

  it('returns exactly false when every key is distinct (duplicate count 0)', () => {
    expect(hasDuplicates([1, 2, 3], (value) => value)).toBe(false);
    expect(hasDuplicates(['ant', 'bee', 'cow'], (word) => word[0])).toBe(false);
    expect(duplicatesBy([1, 2, 3], (value) => value)).toEqual([]);
  });

  it('returns exactly true when duplicate count is 1 (just above 0 boundary)', () => {
    const items = [1, 2, 1];
    expect(hasDuplicates(items, (value) => value)).toBe(true);
    expect(duplicatesBy(items, (value) => value)).toEqual([1]);
  });

  it('returns exactly true when duplicate count is above 1', () => {
    const items = ['a', 'b', 'a', 'b', 'a'];
    expect(hasDuplicates(items, (word) => word)).toBe(true);
    expect(duplicatesBy(items, (word) => word)).toEqual(['a', 'b', 'a']);
  });

  it('reaches the duplicate branch through the key selector, not object identity', () => {
    const first = { id: 1, label: 'first' };
    const second = { id: 2, label: 'second' };
    const third = { id: 1, label: 'collision' };
    expect(hasDuplicates([first, second], (item) => item.id)).toBe(false);
    expect(hasDuplicates([first, second, third], (item) => item.id)).toBe(true);
    expect(duplicatesBy([first, second, third], (item) => item.id)).toEqual([third]);
  });
});
