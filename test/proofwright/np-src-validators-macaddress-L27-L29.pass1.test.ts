import { describe, expect, it } from 'vitest';
import { isMacAddressUsable } from '../../src/validators/macAddress';

describe('isMacAddressUsable (src/validators/macAddress.ts lines 27-29)', () => {
  it('returns true for a valid unicast MAC (even first octet) with default allowMulticast', () => {
    expect(isMacAddressUsable('00:1A:2B:3C:4D:5E')).toBe(true);
    expect(isMacAddressUsable('0A:00:00:00:00:00')).toBe(true);
    expect(isMacAddressUsable('FE:FF:FF:FF:FF:FF')).toBe(true);
  });

  it('returns false for a valid multicast MAC (odd first octet) when allowMulticast is default false', () => {
    expect(isMacAddressUsable('01:00:5E:00:00:01')).toBe(false);
    expect(isMacAddressUsable('0B:00:00:00:00:00')).toBe(false);
    expect(isMacAddressUsable('FF:FF:FF:FF:FF:FF')).toBe(false);
  });

  it('returns false for a valid multicast MAC when allowMulticast is explicitly false', () => {
    expect(isMacAddressUsable('01:1A:2B:3C:4D:5E', false)).toBe(false);
    expect(isMacAddressUsable('03:00:00:00:00:00', false)).toBe(false);
  });

  it('returns true for a valid multicast MAC when allowMulticast is true', () => {
    expect(isMacAddressUsable('01:00:5E:00:00:01', true)).toBe(true);
    expect(isMacAddressUsable('03:00:00:00:00:00', true)).toBe(true);
    expect(isMacAddressUsable('FF:FF:FF:FF:FF:FF', true)).toBe(true);
  });

  it('returns true for a valid unicast MAC when allowMulticast is true', () => {
    expect(isMacAddressUsable('00:1A:2B:3C:4D:5E', true)).toBe(true);
    expect(isMacAddressUsable('FE:FF:FF:FF:FF:FF', true)).toBe(true);
  });

  it('falls through to isValidMacAddress and returns false for invalid MACs with an even prefix', () => {
    expect(isMacAddressUsable('')).toBe(false);
    expect(isMacAddressUsable('zz')).toBe(false);
    expect(isMacAddressUsable('00:1A:2B:3C:4D')).toBe(false);
    expect(isMacAddressUsable('00:1A:2B:3C:4D:5E:6F')).toBe(false);
    expect(isMacAddressUsable('00-1A-2B-3C-4D-5E')).toBe(false);
    expect(isMacAddressUsable('00:1a:2b:3c:4d:5e')).toBe(false);
    expect(isMacAddressUsable('0G:00:00:00:00:00')).toBe(false);
  });

  it('falls through to isValidMacAddress and returns false for invalid MACs when allowMulticast is true', () => {
    expect(isMacAddressUsable('', true)).toBe(false);
    expect(isMacAddressUsable('zz', true)).toBe(false);
    expect(isMacAddressUsable('01:00:5E:00:00', true)).toBe(false);
    expect(isMacAddressUsable('01:00:5E:00:00:01:02', true)).toBe(false);
    expect(isMacAddressUsable('01-00-5E-00-00-01', true)).toBe(false);
    expect(isMacAddressUsable('01:00:5e:00:00:01', true)).toBe(false);
    expect(isMacAddressUsable('0H:00:00:00:00:00', true)).toBe(false);
  });

  it('rejects invalid MACs with an odd prefix regardless of allowMulticast', () => {
    expect(isMacAddressUsable('01:00:5E:00:00', false)).toBe(false);
    expect(isMacAddressUsable('01:00:5E:00:00', true)).toBe(false);
    expect(isMacAddressUsable('0B:00:00:00:00', false)).toBe(false);
    expect(isMacAddressUsable('0B:00:00:00:00', true)).toBe(false);
  });
});
