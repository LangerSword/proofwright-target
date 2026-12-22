import { describe, expect, it } from 'vitest';
import { shiftBand } from '../../src/encoding/rot13';

describe('shiftBand (src/encoding/rot13.ts lines 23-27)', () => {
  it('returns identity when shift normalizes to 0', () => {
    expect(shiftBand(0)).toBe('identity');
    expect(shiftBand(26)).toBe('identity');
    expect(shiftBand(-26)).toBe('identity');
    expect(shiftBand(52)).toBe('identity');
  });

  it('returns low for normalized shifts 1 through 8', () => {
    expect(shiftBand(1)).toBe('low');
    expect(shiftBand(8)).toBe('low');
    expect(shiftBand(-18)).toBe('low');
    expect(shiftBand(27)).toBe('low');
  });

  it('returns medium for normalized shifts 9 through 17', () => {
    expect(shiftBand(9)).toBe('medium');
    expect(shiftBand(17)).toBe('medium');
    expect(shiftBand(-9)).toBe('medium');
    expect(shiftBand(-17)).toBe('medium');
    expect(shiftBand(43)).toBe('medium');
  });

  it('returns high for normalized shifts 18 through 25', () => {
    expect(shiftBand(18)).toBe('high');
    expect(shiftBand(25)).toBe('high');
    expect(shiftBand(-1)).toBe('high');
    expect(shiftBand(-8)).toBe('high');
    expect(shiftBand(51)).toBe('high');
  });
});
