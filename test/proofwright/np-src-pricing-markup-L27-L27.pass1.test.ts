import { describe, expect, it } from 'vitest';
import { isHealthyMargin } from '../../src/pricing/markup';

describe('isHealthyMargin (src/pricing/markup.ts line 27)', () => {
  it('returns true when both operands are true', () => {
    expect(isHealthyMargin(100, 50)).toBe(true);
    expect(isHealthyMargin(2, 1)).toBe(true);
  });

  it('evaluates the left operand (priceCents > costCents) true while the right operand (costCents >= 0) is false', () => {
    expect(isHealthyMargin(1, -1)).toBe(false);
    expect(isHealthyMargin(0, -5)).toBe(false);
  });

  it('evaluates the left operand (priceCents > costCents) false while the right operand (costCents >= 0) is true', () => {
    expect(isHealthyMargin(50, 100)).toBe(false);
    expect(isHealthyMargin(0, 0)).toBe(false);
  });

  it('returns false when both operands are false', () => {
    expect(isHealthyMargin(-5, -1)).toBe(false);
    expect(isHealthyMargin(-10, -10)).toBe(false);
  });

  it('pins the priceCents > costCents boundary at exact, boundary - 1, and boundary + 1', () => {
    expect(isHealthyMargin(99, 100)).toBe(false);
    expect(isHealthyMargin(100, 100)).toBe(false);
    expect(isHealthyMargin(101, 100)).toBe(true);
  });

  it('pins the costCents >= 0 boundary at exact, boundary - 1, and boundary + 1', () => {
    expect(isHealthyMargin(1, -1)).toBe(false);
    expect(isHealthyMargin(1, 0)).toBe(true);
    expect(isHealthyMargin(2, 1)).toBe(true);
  });
});
