import { describe, expect, it } from 'vitest';
import {
  isValidVin,
  normalizeVin,
  vinModelYear,
  vinMileageBand,
  vinRegion,
} from '../../src/validators/vin';

describe('VIN helpers (src/validators/vin.ts lines 1-31)', () => {
  it('isValidVin accepts 17 characters without I/O/Q and rejects everything else', () => {
    expect(isValidVin('1HGCM82633A004352')).toBe(true);
    expect(isValidVin('1HGCM82633A00435I')).toBe(false); // I is not allowed
    expect(isValidVin('1HGCM82633A00435')).toBe(false); // 16 chars
    expect(isValidVin('1HGCM82633A0043522')).toBe(false); // 18
  });

  it('normalizeVin trims and uppercases but does not validate', () => {
    expect(normalizeVin(' 1hgcm82633a004352 ')).toBe('1HGCM82633A004352');
    expect(normalizeVin('nope')).toBe('NOPE');
  });

  it('vinRegion maps the first character and invalid input', () => {
    expect(vinRegion('1HGCM82633A004352')).toBe('north-america');
    expect(vinRegion('4T1BG1KK5HU123456')).toBe('north-america');
    expect(vinRegion('WDB12345678901234')).toBe('germany');
    expect(vinRegion('JHM12345678901234')).toBe('other');
    expect(vinRegion('bad')).toBe('invalid');
  });

  it('vinModelYear returns the position-10 code or null', () => {
    expect(vinModelYear('1HGCM82633A004352')).toBe('3');
    expect(vinModelYear('bad')).toBeNull();
  });

  it('vinMileageBand buckets at 50k/150k and rejects negative', () => {
    expect(vinMileageBand(-1)).toBe('invalid');
    expect(vinMileageBand(0)).toBe('low');
    expect(vinMileageBand(50000)).toBe('low');
    expect(vinMileageBand(50001)).toBe('medium');
    expect(vinMileageBand(150000)).toBe('medium');
    expect(vinMileageBand(150001)).toBe('high');
  });
});
