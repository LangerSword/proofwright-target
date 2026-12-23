import { describe, expect, it } from 'vitest';
import { romanLengthHint } from '../../src/formatters/roman';

describe('romanLengthHint (src/formatters/roman.ts lines 37-40)', () => {
  it('returns invalid for negative values', () => {
    expect(romanLengthHint(-1)).toBe('invalid');
    expect(romanLengthHint(-1000)).toBe('invalid');
  });

  it('returns short at zero and through the <= 10 boundary', () => {
    expect(romanLengthHint(0)).toBe('short');
    expect(romanLengthHint(1)).toBe('short');
    expect(romanLengthHint(10)).toBe('short');
  });

  it('returns medium above 10 through the <= 100 boundary', () => {
    expect(romanLengthHint(11)).toBe('medium');
    expect(romanLengthHint(50)).toBe('medium');
    expect(romanLengthHint(100)).toBe('medium');
  });

  it('returns long above 100 without an upper cap', () => {
    expect(romanLengthHint(101)).toBe('long');
    expect(romanLengthHint(3999)).toBe('long');
    expect(romanLengthHint(100000)).toBe('long');
  });

  it('handles negative boundary zero vs -1 explicitly', () => {
    expect(romanLengthHint(-1)).toBe('invalid');
    expect(romanLengthHint(0)).toBe('short');
  });
});
