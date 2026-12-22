import { describe, expect, it } from 'vitest';
import { uuidVariant } from '../../src/validators/uuid';

describe('uuidVariant (src/validators/uuid.ts lines 19-23)', () => {
  it('line 19-20: returns null for an empty string', () => {
    expect(uuidVariant('')).toBe(null);
  });

  it('line 19-20: returns null for a non-UUID string', () => {
    expect(uuidVariant('not-a-uuid')).toBe(null);
  });

  it('line 19-20: returns null at the 35/37 length boundaries of a UUID', () => {
    expect(uuidVariant('00000000-0000-4000-8000-00000000000')).toBe(null);
    expect(uuidVariant('00000000-0000-4000-8000-0000000000000')).toBe(null);
  });

  it('line 19-20: returns null when the value only differs at index 19 from a valid variant', () => {
    expect(uuidVariant('00000000-0000-4000-7000-000000000000')).toBe(null);
    expect(uuidVariant('00000000-0000-4000-c000-000000000000')).toBe(null);
  });

  it('line 19-20: returns null for uppercase UUID text (regex is lowercase-only)', () => {
    expect(uuidVariant('00000000-0000-4000-8000-00000000000A')).toBe(null);
    expect(uuidVariant('00000000-0000-4000-8000-00000000000a'.toUpperCase())).toBe(null);
  });

  it('line 22-23: returns rfc4122 when index 19 is "8"', () => {
    expect(uuidVariant('00000000-0000-4000-8000-000000000000')).toBe('rfc4122');
  });

  it('line 22-23: returns rfc4122 when index 19 is "9"', () => {
    expect(uuidVariant('00000000-0000-4000-9000-000000000000')).toBe('rfc4122');
  });

  it('line 22-23: returns rfc4122 when index 19 is "a"', () => {
    expect(uuidVariant('00000000-0000-4000-a000-000000000000')).toBe('rfc4122');
  });

  it('line 22-23: returns rfc4122 when index 19 is "b"', () => {
    expect(uuidVariant('00000000-0000-4000-b000-000000000000')).toBe('rfc4122');
  });

  it('line 19-23: a valid v4 UUID reaches line 22-23 and returns a string, not null', () => {
    expect(uuidVariant('123e4567-e89b-42d3-a456-426614174000')).toBe('rfc4122');
  });
});
