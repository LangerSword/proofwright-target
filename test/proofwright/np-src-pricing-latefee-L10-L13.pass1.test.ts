import { describe, expect, it } from 'vitest';
import { lateFeeBand } from '../../src/pricing/lateFee';

describe('lateFeeBand (src/pricing/lateFee.ts lines 10-13)', () => {
  it("returns 'on-time' at zero and negative daysLate", () => {
    expect(lateFeeBand(0)).toBe('on-time');
    expect(lateFeeBand(-1)).toBe('on-time');
    expect(lateFeeBand(-30)).toBe('on-time');
  });

  it("returns 'grace' at boundary 1 through 7 with both adjacent values pinned", () => {
    expect(lateFeeBand(1)).toBe('grace');
    expect(lateFeeBand(7)).toBe('grace');
  });

  it("returns 'delinquent' at boundary 8 and exactly 30", () => {
    expect(lateFeeBand(8)).toBe('delinquent');
    expect(lateFeeBand(15)).toBe('delinquent');
    expect(lateFeeBand(29)).toBe('delinquent');
    expect(lateFeeBand(30)).toBe('delinquent');
  });

  it("returns 'collections' at boundary 31 and above", () => {
    expect(lateFeeBand(31)).toBe('collections');
    expect(lateFeeBand(32)).toBe('collections');
    expect(lateFeeBand(365)).toBe('collections');
  });

  it('pins each boundary transition pair', () => {
    expect([lateFeeBand(-1), lateFeeBand(0), lateFeeBand(1)]).toEqual([
      'on-time',
      'on-time',
      'grace',
    ]);
    expect([lateFeeBand(6), lateFeeBand(7), lateFeeBand(8)]).toEqual([
      'grace',
      'grace',
      'delinquent',
    ]);
    expect([lateFeeBand(29), lateFeeBand(30), lateFeeBand(31)]).toEqual([
      'delinquent',
      'delinquent',
      'collections',
    ]);
  });
});
