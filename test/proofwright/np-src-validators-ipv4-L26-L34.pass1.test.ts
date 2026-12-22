import { describe, expect, it } from 'vitest';
import { cidrContains } from '../../src/validators/ipv4';

describe('cidrContains (src/validators/ipv4.ts lines 26-34)', () => {
  it('splits cidr on "/" and returns false when network is invalid but ip is valid (net === null alone)', () => {
    expect(cidrContains('999.0.0.0/24', '1.2.3.4')).toBe(false);
    expect(cidrContains('not-an-ip/24', '1.2.3.4')).toBe(false);
    expect(cidrContains('300.168.1.0/24', '192.168.1.5')).toBe(false);
  });

  it('returns false when ip is invalid but cidr network is valid (addr === null alone)', () => {
    expect(cidrContains('192.168.1.0/24', '999.1.1.1')).toBe(false);
    expect(cidrContains('10.0.0.0/8', '')).toBe(false);
    expect(cidrContains('10.0.0.0/8', '1.2.3')).toBe(false);
  });

  it('returns false when both network and ip are invalid', () => {
    expect(cidrContains('bad/24', 'also-bad')).toBe(false);
  });

  it('missing slash gives prefixRaw undefined -> Number(undefined) NaN -> non-integer prefix returns false', () => {
    expect(cidrContains('192.168.1.0', '192.168.1.5')).toBe(false);
    expect(cidrContains('192.168.1.0', '192.168.1.0')).toBe(false);
  });

  it('rejects non-integer prefix alone (!Number.isInteger(prefix))', () => {
    expect(cidrContains('192.168.1.0/abc', '192.168.1.5')).toBe(false);
    expect(cidrContains('192.168.1.0/24.5', '192.168.1.5')).toBe(false);
    expect(cidrContains('192.168.1.0/16.5', '192.168.1.5')).toBe(false);
  });

  it('rejects negative prefix alone (prefix < 0), accepts 0 boundary', () => {
    expect(cidrContains('192.168.1.0/-1', '192.168.1.5')).toBe(false);
    expect(cidrContains('192.168.1.0/-24', '192.168.1.5')).toBe(false);
    expect(cidrContains('192.168.1.0/0', '192.168.1.5')).toBe(true);
  });

  it('rejects prefix > 32 alone, accepts 32 boundary and 31', () => {
    expect(cidrContains('192.168.1.0/33', '192.168.1.5')).toBe(false);
    expect(cidrContains('192.168.1.0/64', '192.168.1.5')).toBe(false);
    expect(cidrContains('192.168.1.5/32', '192.168.1.5')).toBe(true);
    expect(cidrContains('192.168.1.4/31', '192.168.1.5')).toBe(true);
  });

  it('prefix === 0 returns true for any valid addresses regardless of value', () => {
    expect(cidrContains('0.0.0.0/0', '255.255.255.255')).toBe(true);
    expect(cidrContains('192.168.1.0/0', '10.0.0.1')).toBe(true);
  });

  it('prefix === 0 still returns false when an address is invalid (net/addr check precedes prefix check)', () => {
    expect(cidrContains('0.0.0.0/0', 'bad')).toBe(false);
    expect(cidrContains('bad/0', '1.2.3.4')).toBe(false);
  });

  it('computes mask and compares masked addresses: inside returns true, outside returns false', () => {
    expect(cidrContains('192.168.1.0/24', '192.168.1.0')).toBe(true);
    expect(cidrContains('192.168.1.0/24', '192.168.1.255')).toBe(true);
    expect(cidrContains('192.168.1.0/24', '192.168.2.0')).toBe(false);
    expect(cidrContains('192.168.1.0/24', '192.168.0.255')).toBe(false);
  });

  it('handles wider masks (prefix 8 and 16) with true and false results', () => {
    expect(cidrContains('10.0.0.0/8', '10.255.255.254')).toBe(true);
    expect(cidrContains('10.0.0.0/8', '11.0.0.0')).toBe(false);
    expect(cidrContains('172.16.0.0/16', '172.16.99.1')).toBe(true);
    expect(cidrContains('172.16.0.0/16', '172.17.0.1')).toBe(false);
  });

  it('handles high-bit addresses (first octet >= 128) on both equality sides', () => {
    expect(cidrContains('200.0.0.0/8', '200.255.255.254')).toBe(true);
    expect(cidrContains('200.0.0.0/8', '201.0.0.0')).toBe(false);
    expect(cidrContains('200.0.0.0/8', '128.0.0.1')).toBe(false);
    expect(cidrContains('255.255.255.255/32', '255.255.255.255')).toBe(true);
    expect(cidrContains('255.255.255.255/32', '255.255.255.254')).toBe(false);
  });
});
