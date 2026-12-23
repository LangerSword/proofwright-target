import { describe, expect, it } from 'vitest';
import { isMaskedAccount } from '../../src/formatters/accountMask';

describe('isMaskedAccount', () => {
  it('returns false when the value has no asterisk even if the prefix is digit-free', () => {
    expect(isMaskedAccount('abcd1234')).toBe(false);
    expect(isMaskedAccount('')).toBe(false);
  });

  it('returns true when the value has an asterisk and the prefix has no digit', () => {
    expect(isMaskedAccount('****5678')).toBe(true);
    expect(isMaskedAccount('ab*cd5678')).toBe(true);
    expect(isMaskedAccount('****')).toBe(true);
  });

  it('returns false when the value has an asterisk but the prefix contains a digit', () => {
    expect(isMaskedAccount('12*4567')).toBe(false);
    expect(isMaskedAccount('abc1*efg')).toBe(false);
  });

  it('excludes exactly the last four characters from the digit check', () => {
    expect(isMaskedAccount('abcd*1efg')).toBe(true);
    expect(isMaskedAccount('abc1*efg')).toBe(false);
  });
});
