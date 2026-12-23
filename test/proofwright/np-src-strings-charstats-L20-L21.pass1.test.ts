import { describe, expect, it } from 'vitest';
import { letterDensity } from '../../src/strings/charStats';

describe('letterDensity (src/strings/charStats.ts lines 20-21)', () => {
  it('returns 0 for empty input via the input.length === 0 branch', () => {
    expect(letterDensity('')).toBe(0);
  });

  it('counts ASCII letters (lowercase and uppercase) and ignores other characters', () => {
    expect(letterDensity('abc')).toBe(1);
    expect(letterDensity('ABC')).toBe(1);
    expect(letterDensity('a1')).toBe(0.5);
    expect(letterDensity('a!b@c#')).toBe(0.5);
    expect(letterDensity('ab1')).toBe(0.67);
    expect(letterDensity('a b')).toBe(0.67);
  });

  it('returns 0 when non-empty input has no ASCII letters', () => {
    expect(letterDensity('12345')).toBe(0);
    expect(letterDensity(' ')).toBe(0);
    expect(letterDensity('!@#')).toBe(0);
    expect(letterDensity('é')).toBe(0);
  });

  it('rounds density to two decimal places', () => {
    expect(letterDensity('a1234')).toBe(0.2);
    expect(letterDensity('ab12345')).toBe(0.29);
    expect(letterDensity('abc1234')).toBe(0.43);
    expect(letterDensity('abcdefgh1')).toBe(0.89);
  });
});
