import { describe, expect, it } from 'vitest';
import { excerpt } from '../../src/formatters/truncate';

describe('excerpt (src/formatters/truncate.ts lines 25-27)', () => {
  it('returns empty string for a negative start even with positive length', () => {
    expect(excerpt('hello world', -1, 5)).toBe('');
    expect(excerpt('hello world', -100, 3)).toBe('');
  });

  it('returns the full slice when length is exactly equal to zero (inclusive boundary at line 26)', () => {
    expect(excerpt('hello', 2, 0)).toBe('');
    expect(excerpt('', 0, 0)).toBe('');
    expect(excerpt('hello', 0, 0)).toBe('');
  });

  it('returns empty string for negative length (false side boundary of line 26)', () => {
    expect(excerpt('hello', 1, -1)).toBe('');
    expect(excerpt('hello', 0, -5)).toBe('');
  });

  it('returns exact slice for positive length with start at zero', () => {
    expect(excerpt('hello world', 0, 5)).toBe('hello');
    expect(excerpt('hello world', 0, 1)).toBe('h');
  });

  it('returns exact slice for positive length with start inside the string', () => {
    expect(excerpt('hello world', 6, 5)).toBe('world');
    expect(excerpt('hello world', 3, 1)).toBe('l');
  });

  it('clamps the slice to the end of the string', () => {
    expect(excerpt('hello', 3, 10)).toBe('lo');
    expect(excerpt('hello', 5, 4)).toBe('');
    expect(excerpt('hello', 10, 3)).toBe('');
  });
});
