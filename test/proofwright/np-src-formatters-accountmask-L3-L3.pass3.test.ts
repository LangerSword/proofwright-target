import { describe, expect, it } from 'vitest';
import { maskAccount } from '../../src/formatters/accountMask';

describe('maskAccount length boundary (line 3: clean.length <= 4)', () => {
  it('returns the clean account unchanged when digits length equals the boundary 4', () => {
    expect(maskAccount('1234')).toBe('1234');
    expect(maskAccount('(123-4)')).toBe('1234');
  });

  it('returns the clean account unchanged just inside the boundary (length 3)', () => {
    expect(maskAccount('123')).toBe('123');
  });

  it('masks all but the last four digits just outside the boundary (length 5)', () => {
    expect(maskAccount('12345')).toBe('*2345');
    expect(maskAccount('12-345')).toBe('*2345');
  });
});
