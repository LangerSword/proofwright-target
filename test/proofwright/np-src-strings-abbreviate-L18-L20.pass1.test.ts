import { describe, expect, it } from 'vitest';
import { truncateWords } from '../../src/strings/abbreviate';

describe('truncateWords (src/strings/abbreviate.ts lines 18-20)', () => {
  it('returns all words joined without ellipsis when words.length equals count (threshold)', () => {
    expect(truncateWords('one two three', 3)).toBe('one two three');
    expect(truncateWords('one two', 2)).toBe('one two');
    expect(truncateWords('solo', 1)).toBe('solo');
  });

  it('returns all words joined without ellipsis when words.length is below count', () => {
    expect(truncateWords('one two', 5)).toBe('one two');
    expect(truncateWords('one', 3)).toBe('one');
  });

  it('truncates with ellipsis when words.length exceeds count by one', () => {
    expect(truncateWords('one two three four', 3)).toBe('one two three…');
    expect(truncateWords('one two three', 2)).toBe('one two…');
    expect(truncateWords('one two', 1)).toBe('one…');
  });

  it('truncates with ellipsis when words.length far exceeds count', () => {
    expect(truncateWords('a b c d e f', 2)).toBe('a b…');
    expect(truncateWords('the quick brown fox jumps over the lazy dog', 4)).toBe(
      'the quick brown fox…'
    );
  });

  it('normalizes extra whitespace before deciding the threshold', () => {
    expect(truncateWords('  one   two  ', 2)).toBe('one two');
    expect(truncateWords('  one   two   three  ', 2)).toBe('one two…');
  });

  it('returns empty string for empty or whitespace-only input', () => {
    expect(truncateWords('', 3)).toBe('');
    expect(truncateWords('   \t\n  ', 3)).toBe('');
  });

  it('returns just the ellipsis when count is zero and there are words', () => {
    expect(truncateWords('one two', 0)).toBe('…');
    expect(truncateWords('one', 0)).toBe('…');
  });

  it('returns empty string when count is zero and there are no words (both branches agree)', () => {
    expect(truncateWords('', 0)).toBe('');
    expect(truncateWords('   ', 0)).toBe('');
  });

  it('follows Array.prototype.slice semantics for negative count', () => {
    expect(truncateWords('one two', -1)).toBe('one…');
    expect(truncateWords('one', -5)).toBe('…');
    // words is empty, but 0 <= -1 is false, so the ellipsis branch runs on an empty slice
    expect(truncateWords('   ', -1)).toBe('…');
  });
});
