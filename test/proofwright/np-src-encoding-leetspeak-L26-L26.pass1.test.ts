import { describe, expect, it } from 'vitest';
import { isLeetText } from '../../src/encoding/leetspeak';

describe('isLeetText (src/encoding/leetspeak.ts line 26)', () => {
  it('returns true for each leet digit alone (4, 3, 0)', () => {
    expect(isLeetText('4')).toBe(true);
    expect(isLeetText('3')).toBe(true);
    expect(isLeetText('0')).toBe(true);
  });

  it('returns false when none of 4, 3, 0 is present', () => {
    expect(isLeetText('')).toBe(false);
    expect(isLeetText('abc')).toBe(false);
    expect(isLeetText('1257')).toBe(false);
  });

  it('returns true when any pair of 4, 3, 0 is present', () => {
    expect(isLeetText('73')).toBe(true);
    expect(isLeetText('40')).toBe(true);
    expect(isLeetText('34')).toBe(true);
  });

  it('returns false when a leet digit is present but the text has any uppercase letter', () => {
    expect(isLeetText('4A')).toBe(false);
    expect(isLeetText('3B')).toBe(false);
    expect(isLeetText('0C')).toBe(false);
    expect(isLeetText('Z')).toBe(false);
    expect(isLeetText('h3ll0')).toBe(true);
  });

  it('treats boundary characters adjacent to the required set exactly', () => {
    expect(isLeetText('/')).toBe(false);
    expect(isLeetText('5')).toBe(false);
    expect(isLeetText('4 ')).toBe(true);
    expect(isLeetText(' 4')).toBe(true);
  });
});
