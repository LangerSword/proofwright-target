import { describe, expect, it } from 'vitest';
import { isHostnameUsable } from '../../src/validators/hostname';

describe('isHostnameUsable (src/validators/hostname.ts lines 29-30)', () => {
  it('returns false from line 29 when requireDot is true and value has no dot (exact false literal)', () => {
    // A (requireDot) true, B (!includes('.')) true -> line 29 short-circuits to false
    expect(isHostnameUsable('example', true)).toBe(false);
    expect(isHostnameUsable('a', true)).toBe(false);
    expect(isHostnameUsable('', true)).toBe(false);
  });

  it('falls through line 29 to line 30 when requireDot is true and value has a dot', () => {
    // A true, B false -> && false -> line 30 length check
    expect(isHostnameUsable('a.b', true)).toBe(true);
    expect(isHostnameUsable('example.com', true)).toBe(true);
    // length 1 (exact boundary) with a dot still false on line 30
    expect(isHostnameUsable('.', true)).toBe(false);
  });

  it('isolates the left side of &&: requireDot false with no dot reaches line 30 (length > 1)', () => {
    // A false, B true -> A && B is false (&& skips return), line 30 decides
    // Mutating && to || would return false here for length > 1
    expect(isHostnameUsable('ab', false)).toBe(true);
    expect(isHostnameUsable('example', false)).toBe(true);
    expect(isHostnameUsable('a', false)).toBe(false);
  });

  it('defaults requireDot to false and ignores missing dot when length > 1', () => {
    expect(isHostnameUsable('ab')).toBe(true);
    expect(isHostnameUsable('example')).toBe(true);
    expect(isHostnameUsable('a')).toBe(false);
    expect(isHostnameUsable('')).toBe(false);
  });

  it('pins line 30 exact boundary N=1: lengths 0, 1 and 2', () => {
    // N-1 = 0
    expect(isHostnameUsable('', false)).toBe(false);
    expect(isHostnameUsable('')).toBe(false);
    // N = 1 (exact boundary; > vs >= killed here)
    expect(isHostnameUsable('a', false)).toBe(false);
    expect(isHostnameUsable('.', false)).toBe(false);
    expect(isHostnameUsable('a', true)).toBe(false);
    // N+1 = 2
    expect(isHostnameUsable('ab', false)).toBe(true);
    expect(isHostnameUsable('a.', false)).toBe(true);
    expect(isHostnameUsable('a.', true)).toBe(true);
  });

  it('returns false with requireDot true and single-char dotted value (line 30 boundary)', () => {
    // line 29 passes (contains dot), line 30: length 1 is not > 1
    expect(isHostnameUsable('.', true)).toBe(false);
    expect(isHostnameUsable('a.b', true)).toBe(true);
  });

  it('does not enforce hostname shape on lines 29-30, only dot and length', () => {
    expect(isHostnameUsable('--bad--', false)).toBe(true);
    expect(isHostnameUsable('--bad--', true)).toBe(false);
    expect(isHostnameUsable('UPPER.CASE', true)).toBe(true);
  });
});
