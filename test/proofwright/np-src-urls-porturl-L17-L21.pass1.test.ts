import { describe, expect, it } from 'vitest';
import { isDefaultPort } from '../../src/urls/portUrl';

describe('isDefaultPort (portUrl.ts lines 17-21)', () => {
  it('returns true when the URL has no explicit port', () => {
    expect(isDefaultPort('https://example.com/path')).toBe(true);
    expect(isDefaultPort('http://example.com')).toBe(true);
    expect(isDefaultPort('ftp://example.com/file')).toBe(true);
    expect(isDefaultPort('not a url')).toBe(true);
  });

  it('returns true only for port 443 on https:// and false for any other valid https port', () => {
    expect(isDefaultPort('https://example.com:443')).toBe(true);
    expect(isDefaultPort('https://example.com:443/path?q=1')).toBe(true);
    expect(isDefaultPort('https://example.com:80')).toBe(false);
    expect(isDefaultPort('https://example.com:4430')).toBe(false);
    expect(isDefaultPort('https://example.com:8443/')).toBe(false);
  });

  it('returns true only for port 80 on http:// and false for any other valid http port', () => {
    expect(isDefaultPort('http://example.com:80')).toBe(true);
    expect(isDefaultPort('http://example.com:80/path')).toBe(true);
    expect(isDefaultPort('http://example.com:443')).toBe(false);
    expect(isDefaultPort('http://example.com:8080/')).toBe(false);
    expect(isDefaultPort('http://example.com:8')).toBe(false);
  });

  it('returns false for non-http(s) schemes with explicit valid ports', () => {
    expect(isDefaultPort('ftp://example.com:80')).toBe(false);
    expect(isDefaultPort('ftp://example.com:443')).toBe(false);
    expect(isDefaultPort('ftp://example.com:21')).toBe(false);
  });

  it('returns true when the explicit port is out of the accepted range (urlPort null path)', () => {
    expect(isDefaultPort('https://example.com:0')).toBe(true);
    expect(isDefaultPort('https://example.com:65536')).toBe(true);
    expect(isDefaultPort('http://example.com:0')).toBe(true);
    expect(isDefaultPort('http://example.com:70000')).toBe(true);
  });

  it('is case-sensitive on the scheme for the https/http checks', () => {
    expect(isDefaultPort('HTTPS://example.com:443')).toBe(false);
    expect(isDefaultPort('HTTP://example.com:80')).toBe(false);
  });
});
