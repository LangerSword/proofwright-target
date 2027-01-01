import { describe, expect, it } from 'vitest';
import { isSecureUrl, protocolDefaultPort, protocolOf, upgradeProtocol } from '../../src/urls/protocolUrl';

describe('protocol helpers (src/urls/protocolUrl.ts lines 1-21)', () => {
  it('protocolOf returns the lowercase scheme only for hierarchical URLs', () => {
    expect(protocolOf('https://example.com')).toBe('https');
    expect(protocolOf('HTTPS://Example.com')).toBe('https');
    expect(protocolOf('//example.com')).toBe('');
    expect(protocolOf('mailto:a@b.c')).toBe('');
    expect(protocolOf('not a url')).toBe('');
  });

  it('isSecureUrl covers https and wss', () => {
    expect(isSecureUrl('https://x.test')).toBe(true);
    expect(isSecureUrl('wss://x.test')).toBe(true);
    expect(isSecureUrl('http://x.test')).toBe(false);
    expect(isSecureUrl('ws://x.test')).toBe(false);
    expect(isSecureUrl('ftp://x.test')).toBe(false);
  });

  it('upgradeProtocol upgrades http and ws only when lowercase', () => {
    expect(upgradeProtocol('http://x.test/a')).toBe('https://x.test/a');
    expect(upgradeProtocol('ws://x.test')).toBe('wss://x.test');
    expect(upgradeProtocol('HTTP://x.test')).toBe('HTTP://x.test');
    expect(upgradeProtocol('wss://x.test')).toBe('wss://x.test');
  });

  it('protocolDefaultPort maps known schemes and null otherwise', () => {
    expect(protocolDefaultPort('http')).toBe(80);
    expect(protocolDefaultPort('ws')).toBe(80);
    expect(protocolDefaultPort('https')).toBe(443);
    expect(protocolDefaultPort('wss')).toBe(443);
    expect(protocolDefaultPort('ftp')).toBe(21);
    expect(protocolDefaultPort('ssh')).toBeNull();
  });
});
