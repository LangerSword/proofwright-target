import { describe, expect, it } from 'vitest';
import { refundWindowLabel } from '../../src/pricing/refundPolicy';

describe('refundWindowLabel (src/pricing/refundPolicy.ts lines 8-11)', () => {
  it('returns full through day 7 inclusive (<= 7 branch)', () => {
    expect(refundWindowLabel(0)).toBe('full');
    expect(refundWindowLabel(1)).toBe('full');
    expect(refundWindowLabel(7)).toBe('full');
  });

  it('returns partial starting at day 8 through day 30 inclusive (<= 30 branch)', () => {
    expect(refundWindowLabel(8)).toBe('partial');
    expect(refundWindowLabel(15)).toBe('partial');
    expect(refundWindowLabel(30)).toBe('partial');
  });

  it('returns store-credit starting at day 31 through day 90 inclusive (<= 90 branch)', () => {
    expect(refundWindowLabel(31)).toBe('store-credit');
    expect(refundWindowLabel(60)).toBe('store-credit');
    expect(refundWindowLabel(90)).toBe('store-credit');
  });

  it('returns expired starting at day 91 (fallthrough branch)', () => {
    expect(refundWindowLabel(91)).toBe('expired');
    expect(refundWindowLabel(365)).toBe('expired');
  });

  it('treats negative days as full because -1 <= 7', () => {
    expect(refundWindowLabel(-1)).toBe('full');
  });
});
