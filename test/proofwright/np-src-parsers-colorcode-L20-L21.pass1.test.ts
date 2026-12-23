import { describe, expect, it } from 'vitest';
import { hexColorBrightness, isDarkHexColor } from '../../src/parsers/colorCode';

describe('isDarkHexColor brightness boundaries', () => {
  it('returns true at brightness exactly 0 (black)', () => {
    expect(hexColorBrightness('#000000')).toBe(0);
    expect(isDarkHexColor('#000000')).toBe(true);
    expect(isDarkHexColor('000000')).toBe(true);
  });

  it('returns true just above 0', () => {
    expect(hexColorBrightness('#010101')).toBe(1);
    expect(isDarkHexColor('#010101')).toBe(true);
  });

  it('returns true just below 128', () => {
    expect(hexColorBrightness('#7F7F7F')).toBe(127);
    expect(isDarkHexColor('#7f7f7f')).toBe(true);
  });

  it('returns false at brightness exactly 128', () => {
    expect(hexColorBrightness('#808080')).toBe(128);
    expect(isDarkHexColor('#808080')).toBe(false);
  });

  it('returns false just above 128', () => {
    expect(hexColorBrightness('#818181')).toBe(129);
    expect(isDarkHexColor('#818181')).toBe(false);
  });

  it('returns false for the brightest color (first branch true, second false)', () => {
    expect(hexColorBrightness('#FFFFFF')).toBe(255);
    expect(isDarkHexColor('#FFFFFF')).toBe(false);
  });

  it('returns false when input is not a valid hex color (brightness -1 fails >= 0)', () => {
    expect(hexColorBrightness('not-a-color')).toBe(-1);
    expect(isDarkHexColor('not-a-color')).toBe(false);
    expect(hexColorBrightness('#12345')).toBe(-1);
    expect(isDarkHexColor('#12345')).toBe(false);
    expect(hexColorBrightness('')).toBe(-1);
    expect(isDarkHexColor('')).toBe(false);
  });

  it('respects weighted channel brightness around the 128 threshold', () => {
    expect(hexColorBrightness('#0000FF')).toBe(29);
    expect(isDarkHexColor('#0000FF')).toBe(true);
    expect(hexColorBrightness('#FF0000')).toBe(76);
    expect(isDarkHexColor('#FF0000')).toBe(true);
    expect(hexColorBrightness('#00FF00')).toBe(150);
    expect(isDarkHexColor('#00FF00')).toBe(false);
  });
});
