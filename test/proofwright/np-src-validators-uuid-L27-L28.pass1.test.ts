import { describe, expect, it } from 'vitest';
import { isUuidUsable } from '../../src/validators/uuid';

const NIL_UUID = '00000000-0000-0000-0000-000000000000';
const VALID_UUID = 'f47ac10b-58cc-4372-a567-0e02b2c3d479';

describe('isUuidUsable (src/validators/uuid.ts lines 27-28)', () => {
  it('returns true for the exact nil UUID when allowNil is true', () => {
    expect(isUuidUsable(NIL_UUID, true)).toBe(true);
  });

  it('returns false for the nil UUID when allowNil is false or omitted', () => {
    expect(isUuidUsable(NIL_UUID, false)).toBe(false);
    expect(isUuidUsable(NIL_UUID)).toBe(false);
  });

  it('returns true for a valid non-nil v4 UUID regardless of allowNil', () => {
    expect(isUuidUsable(VALID_UUID, true)).toBe(true);
    expect(isUuidUsable(VALID_UUID, false)).toBe(true);
    expect(isUuidUsable(VALID_UUID)).toBe(true);
  });

  it('returns false for malformed and non-exact nil values even when allowNil is true', () => {
    expect(isUuidUsable('', true)).toBe(false);
    expect(isUuidUsable('not-a-uuid', true)).toBe(false);
    expect(isUuidUsable(`${NIL_UUID} `, true)).toBe(false);
    expect(isUuidUsable(`${NIL_UUID}\n`, true)).toBe(false);
    expect(isUuidUsable(`${NIL_UUID}0`, true)).toBe(false);
    expect(isUuidUsable('00000000-0000-0000-0000-00000000000', true)).toBe(false);
    expect(isUuidUsable('00000000-0000-4000-8000-000000000000', true)).toBe(true);
  });

  it('returns false for malformed values when allowNil is false', () => {
    expect(isUuidUsable('', false)).toBe(false);
    expect(isUuidUsable('not-a-uuid', false)).toBe(false);
    expect(isUuidUsable('f47ac10b-58cc-3372-a567-0e02b2c3d479', false)).toBe(false);
  });
});
