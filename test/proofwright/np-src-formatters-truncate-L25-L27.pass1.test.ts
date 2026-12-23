import { describe, expect, it } from 'vitest';
import { excerpt } from '../../src/formatters/truncate';

describe('excerpt (src/formatters/truncate.ts lines 25-27)', () => {
  it('returns empty string when start is negative', () => {
    expect(excerpt('abcdef', -1, 3)).toBe('');
    expect(excerpt('abcdef', -100, 3)).toBe('');
    expect(excerpt('', -1, 1)).toBe('');
  });

  it('returns empty string when length is zero or negative', () => {
    expect(excerpt('abcdef', 0, 0)).toBe('');
    expect(excerpt('abcdef', 2, 0)).toBe('');
    expect(excerpt('abcdef', 2, -1)).toBe('');
    expect(excerpt('abcdef', 2, -100)).toBe('');
  });

  it('slices from the start boundary (start = 0)', () => {
    expect(excerpt('abcdef', 0, 3)).toBe('abc');
    expect(excerpt('abcdef', 0, 1)).toBe('a');
    expect(excerpt('abcdef', 0, 6)).toBe('abcdef');
    expect(excerpt('abcdef', 0, 100)).toBe('abcdef');
  });

  it('slices at positive start offsets and exact length boundaries', () => {
    expect(excerpt('abcdef', 1, 1)).toBe('b');
    expect(excerpt('abcdef', 1, 2)).toBe('bc');
    expect(excerpt('abcdef', 2, 3)).toBe('cde');
    expect(excerpt('abcdef', 5, 1)).toBe('f');
    expect(excerpt('abcdef', 6, 1)).toBe('');
    expect(excerpt('abcdef', 10, 3)).toBe('');
  });

  it('respects the start < 0 check before the length <= 0 check (both invalid returns empty)', () => {
    expect(excerpt('abcdef', -1, 0)).toBe('');
    expect(excerpt('abcdef', -1, -5)).toBe('');
  });
});
