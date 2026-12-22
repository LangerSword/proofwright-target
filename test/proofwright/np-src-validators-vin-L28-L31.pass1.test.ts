import { describe, expect, it } from 'vitest';
import { vinMileageBand } from '../../src/validators/vin';

describe('vinMileageBand (src/validators/vin.ts lines 28-31)', () => {
  it('returns invalid only for negative mileage (line 28 true branch)', () => {
    expect(vinMileageBand(-1)).toBe('invalid');
    expect(vinMileageBand(-50000)).toBe('invalid');
  });

  it('returns low at the lower boundary 0 and falls through line 28 at 0 and above', () => {
    expect(vinMileageBand(0)).toBe('low');
    expect(vinMileageBand(1)).toBe('low');
  });

  it('returns low exactly at the 50000 threshold (line 29 true boundary)', () => {
    expect(vinMileageBand(50000)).toBe('low');
  });

  it('returns medium one step past 50000 (line 29 false, line 30 true)', () => {
    expect(vinMileageBand(50001)).toBe('medium');
    expect(vinMileageBand(100000)).toBe('medium');
  });

  it('returns medium exactly at the 150000 threshold (line 30 true boundary)', () => {
    expect(vinMileageBand(150000)).toBe('medium');
  });

  it('returns high one step past 150000 (line 30 false, line 31 reached)', () => {
    expect(vinMileageBand(150001)).toBe('high');
    expect(vinMileageBand(1000000)).toBe('high');
  });
});
