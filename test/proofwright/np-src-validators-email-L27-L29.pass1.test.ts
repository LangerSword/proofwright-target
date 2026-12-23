import { describe, expect, it } from 'vitest';
import { obfuscateEmail } from '../../src/validators/email';

describe('obfuscateEmail', () => {
  it('returns the original value when there is no @ (at = -1)', () => {
    expect(obfuscateEmail('plainaddress')).toBe('plainaddress');
    expect(obfuscateEmail('')).toBe('');
  });

  it('returns the original value when @ is at index 0 (boundary at <= 0)', () => {
    expect(obfuscateEmail('@example.com')).toBe('@example.com');
  });

  it('obfuscates the local part when @ is at index 1 (just above the boundary)', () => {
    expect(obfuscateEmail('a@b.com')).toBe('a***@b.com');
  });

  it('keeps the first character and the domain for a typical address', () => {
    expect(obfuscateEmail('alice@example.com')).toBe('a***@example.com');
  });

  it('obfuscates from the first @ when multiple @ characters exist', () => {
    expect(obfuscateEmail('a@b@c.com')).toBe('a***@b@c.com');
  });
});
