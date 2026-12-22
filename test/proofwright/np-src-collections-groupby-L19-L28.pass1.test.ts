import { describe, expect, it } from 'vitest';
import { largestGroupKey } from '../../src/collections/groupBy';

describe('largestGroupKey (src/collections/groupBy.ts lines 19-28)', () => {
  it('returns null and never calls keyOf for an empty input', () => {
    const seen: number[] = [];
    const keyOf = (item: number) => {
      seen.push(item);
      return 'x';
    };
    expect(largestGroupKey([], keyOf)).toBeNull();
    expect(seen).toEqual([]);
  });

  it('returns the single key for one item, passing the exact item to keyOf', () => {
    const seen: number[] = [];
    const keyOf = (item: number) => {
      seen.push(item);
      return item % 2 === 0 ? 'even' : 'odd';
    };
    expect(largestGroupKey([42], keyOf)).toBe('even');
    expect(seen).toEqual([42]);
  });

  it('picks the group with strictly larger size over a size-1 group', () => {
    expect(largestGroupKey(['ant', 'ape', 'bee'], (word) => word[0])).toBe('a');
    expect(largestGroupKey(['ant', 'bee', 'bat'], (word) => word[0])).toBe('b');
  });

  it('picks the group with the higher size among several sizes (just-below vs just-above)', () => {
    const items = ['a1', 'b1', 'b2', 'c1', 'c2', 'c3'];
    expect(largestGroupKey(items, (word) => word[0])).toBe('c');
    const reversed = ['c1', 'c2', 'c3', 'b1', 'b2', 'a1'];
    expect(largestGroupKey(reversed, (word) => word[0])).toBe('c');
  });

  it('keeps the first key on ties because the comparison is strictly greater', () => {
    expect(largestGroupKey(['b1', 'a1'], (word) => word[0])).toBe('b');
    expect(largestGroupKey(['a1', 'b1'], (word) => word[0])).toBe('a');
    expect(
      largestGroupKey(['z1', 'z2', 'm1', 'm2', 'k1', 'k2'], (word) => word[0]),
    ).toBe('z');
  });

  it('does not overwrite bestKey when a later equal-size group is seen after a larger one', () => {
    expect(
      largestGroupKey(['p1', 'p2', 'q1', 'q2', 'r1', 'r2', 'r3'], (word) => word[0]),
    ).toBe('r');
  });

  it('returns the empty-string key when all items group under ""', () => {
    expect(largestGroupKey(['a', 'b'], () => '')).toBe('');
  });

  it('returns null when no group has positive size (input empty only)', () => {
    expect(largestGroupKey<string, string>([], (value) => value)).toBeNull();
  });

  it('calls keyOf exactly once per item with exact arguments and preserves group membership', () => {
    const seen: Array<{ id: number; kind: string }> = [];
    const items = [
      { id: 1, kind: 'x' },
      { id: 2, kind: 'y' },
      { id: 3, kind: 'y' },
    ];
    const keyOf = (item: { id: number; kind: string }) => {
      seen.push(item);
      return item.kind;
    };
    expect(largestGroupKey(items, keyOf)).toBe('y');
    expect(seen).toEqual([
      { id: 1, kind: 'x' },
      { id: 2, kind: 'y' },
      { id: 3, kind: 'y' },
    ]);
    expect(seen[0]).toBe(items[0]);
    expect(seen[1]).toBe(items[1]);
    expect(seen[2]).toBe(items[2]);
  });

  it('uses numeric string keys in Object.entries order when sizes tie', () => {
    expect(largestGroupKey([1, 2], (value) => (value === 1 ? '10' : '2'))).toBe('2');
  });
});
