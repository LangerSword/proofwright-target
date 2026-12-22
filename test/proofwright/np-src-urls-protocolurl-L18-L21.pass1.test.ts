import { describe, expect, it } from 'vitest';
import { protocolDefaultPort } from '../../src/urls/protocolUrl';

describe('protocolDefaultPort', () => {
  it('returns 80 for http and ws only', () => {
    expect(protocolDefaultPort('http')).toBe(80);
    expect(protocolDefaultPort('ws')).toBe(80);
    // near-misses: case and one-character variants must not hit the 80 branch
    expect(protocolDefaultPort('HTTP')).toBeNull();
    expect(protocolDefaultPort('http:')).toBeNull();
    expect(protocolDefaultPort('htt')).toBeNull();
    expect(protocolDefaultPort('wss')).toBe(443);
    expect(protocolDefaultPort('w')).toBeNull();
  });

  it('returns 443 for https and wss only', () => {
    expect(protocolDefaultPort('https')).toBe(443);
    expect(protocolDefaultPort('wss')).toBe(443);
    expect(protocolDefaultPort('HTTPS')).toBeNull();
    expect(protocolDefaultPort('http')).toBe(80);
    expect(protocolDefaultPort('ws')).toBe(80);
    expect(protocolDefaultPort('httpsx')).toBeNull();
    expect(protocolDefaultPort('wsx')).toBeNull();
  });

  it('returns 21 for ftp and null for unknown protocols', () => {
    expect(protocolDefaultPort('ftp')).toBe(21);
    expect(protocolDefaultPort('FTP')).toBeNull();
    expect(protocolDefaultPort('ft')).toBeNull();
    expect(protocolDefaultPort('ftps')).toBeNull();
    expect(protocolDefaultPort('')).toBeNull();
    expect(protocolDefaultPort('mailto')).toBeNull();
    expect(protocolDefaultPort('http://example.com')).toBeNull();
  });
});
