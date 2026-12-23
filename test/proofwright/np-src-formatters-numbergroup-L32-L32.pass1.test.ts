import { describe, expect, it } from 'vitest';
import { isGroupedNumber } from '../../src/formatters/numberGroup';

// Line 32 of src/formatters/numberGroup.ts:
//   return value.includes(',') && value.split(',').every((part) => part.length === 3);
// Conditions pinned: `.includes(',')` truthiness AND `.every(part => part.length === 3)`
// (literal threshold 3, strict equality on each `part.length`).

describe('isGroupedNumber (src/formatters/numberGroup.ts line 32)', () => {
  it('returns true when the string contains a comma and every part is exactly 3 chars', () => {
    expect(isGroupedNumber('123,456')).toBe(true);
    expect(isGroupedNumber('123,456,789')).toBe(true);
  });

  it('pins part length threshold 3: exact 3 passes, 2 and 4 fail', () => {
    expect(isGroupedNumber('12,345')).toBe(false);
    expect(isGroupedNumber('123,45')).toBe(false);
    expect(isGroupedNumber('1234,567')).toBe(false);
    expect(isGroupedNumber('123,4567')).toBe(false);
  });

  it('requires includes(",") to be true even when every part has length 3', () => {
    // "123" splits to ["123"] (length 3) with no comma: includes(',') is false.
    // Kills missing `includes(',')` and `&&` -> `||` mutations.
    expect(isGroupedNumber('123')).toBe(false);
  });

  it('returns false when comma is present but a part is not length 3', () => {
    // includes(',') true, every(...) false; kills `&&` -> `||`.
    expect(isGroupedNumber('1,23')).toBe(false);
    expect(isGroupedNumber('12,3')).toBe(false);
  });

  it('treats edge commas as empty parts (length 0 !== 3)', () => {
    expect(isGroupedNumber(',123')).toBe(false);
    expect(isGroupedNumber('123,')).toBe(false);
    expect(isGroupedNumber(',')).toBe(false);
  });

  it('rejects an empty string and ungrouped long digit runs', () => {
    expect(isGroupedNumber('')).toBe(false);
    expect(isGroupedNumber('123456')).toBe(false);
    expect(isGroupedNumber('123456789')).toBe(false);
  });

  it('rejects mixed valid and invalid parts', () => {
    expect(isGroupedNumber('123,456,78')).toBe(false);
    expect(isGroupedNumber('1,234,567')).toBe(false);
    expect(isGroupedNumber('123,456,789,012')).toBe(true);
  });
});
