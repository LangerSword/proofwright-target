import { describe, expect, it } from 'vitest';
import { vinRegion } from '../../src/validators/vin';

// 17-character VINs using only the allowed alphabet [A-HJ-NPR-Z0-9].
const vinStartingWith = (first: string): string => `${first}HGCM82633A004352`;

describe('vinRegion (src/validators/vin.ts lines 12-16)', () => {
  it('returns invalid when isValidVin is false (short, empty, lowercase, forbidden letters)', () => {
    expect(vinRegion('')).toBe('invalid');
    expect(vinRegion('1234567890123456')).toBe('invalid');
    expect(vinRegion('1HGCM82633A0043521')).toBe('invalid');
    expect(vinRegion('1hgcm82633a004352')).toBe('invalid');
    expect(vinRegion('IHGCM82633A004352')).toBe('invalid');
    expect(vinRegion('OHGCM82633A004352')).toBe('invalid');
    expect(vinRegion('QHGCM82633A004352')).toBe('invalid');
  });

  it('returns north-america for leading 1, with the other leading digits non-matching', () => {
    expect(vinRegion(vinStartingWith('1'))).toBe('north-america');
    expect(vinRegion(vinStartingWith('2'))).toBe('other');
    expect(vinRegion(vinStartingWith('3'))).toBe('other');
  });

  it('returns north-america for leading 4, with the other leading digits non-matching', () => {
    expect(vinRegion(vinStartingWith('4'))).toBe('north-america');
    expect(vinRegion(vinStartingWith('2'))).toBe('other');
    expect(vinRegion(vinStartingWith('5'))).toBe('north-america');
  });

  it('returns north-america for leading 5, with the other leading digits non-matching', () => {
    expect(vinRegion(vinStartingWith('5'))).toBe('north-america');
    expect(vinRegion(vinStartingWith('4'))).toBe('north-america');
    expect(vinRegion(vinStartingWith('6'))).toBe('other');
  });

  it('returns germany for leading W, and other for non-W letters', () => {
    expect(vinRegion(vinStartingWith('W'))).toBe('germany');
    expect(vinRegion(vinStartingWith('V'))).toBe('other');
    expect(vinRegion(vinStartingWith('X'))).toBe('other');
    expect(vinRegion(vinStartingWith('A'))).toBe('other');
  });

  it('returns other for valid VINs not starting with 1, 4, 5, or W', () => {
    expect(vinRegion(vinStartingWith('Z'))).toBe('other');
    expect(vinRegion(vinStartingWith('9'))).toBe('other');
    expect(vinRegion(vinStartingWith('J'))).toBe('other');
  });

  it('returns invalid (not other/germany) when a W-leading VIN is otherwise malformed', () => {
    expect(vinRegion('WHGCM82633A00435')).toBe('invalid');
    expect(vinRegion('wHGCM82633A004352')).toBe('invalid');
  });
});
