import { describe, expect, it } from 'vitest';
import {
  isValidMacAddress,
  isMacAddressUsable,
  macAddressKind,
  macOui,
  normalizeMacAddress,
} from '../../src/validators/macAddress';

describe('macAddress (src/validators/macAddress.ts lines 1-29)', () => {
  it('accepts 17-char colon-separated uppercase hex', () => {
    expect(isValidMacAddress('00:1A:2B:3C:4D:5E')).toBe(true);
    expect(isValidMacAddress('FF:FF:FF:FF:FF:FF')).toBe(true);
    expect(isValidMacAddress('00-1A-2B-3C-4D-5E')).toBe(false);
    expect(isValidMacAddress('00:1a:2b:3c:4d:5e')).toBe(false);
    expect(isValidMacAddress('00:1A:2B:3C:4D:5F6')).toBe(false);
  });

  it('normalizeMacAddress trims and uppercases without validating', () => {
    expect(normalizeMacAddress(' 00:1a:2b:3c:4d:5e ')).toBe('00:1A:2B:3C:4D:5E');
    expect(normalizeMacAddress('not-a-mac')).toBe('NOT-A-MAC');
  });

  it('classifies unicast vs multicast from the first octet', () => {
    expect(macAddressKind('00:11:22:33:44:55')).toBe('unicast');
    expect(macAddressKind('01:11:22:33:44:55')).toBe('multicast');
    expect(macAddressKind('zz:xx')).toBe('invalid');
  });

  it('oui is the first three octets lowercased', () => {
    expect(macOui('00:1A:2B:3C:4D:5E')).toBe('00:1a:2b');
    expect(macOui('nope')).toBeNull();
  });

  it('usable rejects multicast unless allowed', () => {
    expect(isMacAddressUsable('00:11:22:33:44:55')).toBe(true);
    expect(isMacAddressUsable('01:11:22:33:44:55')).toBe(false);
    expect(isMacAddressUsable('01:11:22:33:44:55', true)).toBe(true);
    expect(isMacAddressUsable('nope')).toBe(false);
  });
});
