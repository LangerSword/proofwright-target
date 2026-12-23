import { describe, expect, it } from 'vitest';
import { hostOf, domainOf, subdomainOf } from '../../src/urls/hostFromUrl';

describe('hostFromUrl (src/urls/hostFromUrl.ts lines 15-18)', () => {
  it('domainOf returns the host unchanged at the <= 2 parts boundary', () => {
    expect(domainOf('localhost')).toBe('localhost');
    expect(domainOf('http://localhost')).toBe('localhost');
    expect(domainOf('https://example.com')).toBe('example.com');
    expect(domainOf('https://example.com:8080/path')).toBe('example.com');
  });

  it('domainOf slices the last two parts when host has 3 parts (just past boundary)', () => {
    expect(domainOf('https://www.example.com')).toBe('example.com');
    expect(domainOf('https://api.v2.example.com/a/b')).toBe('example.com');
    expect(domainOf('https://a.b.c.d')).toBe('c.d');
  });

  it('subdomainOf returns empty string when host equals domain', () => {
    expect(subdomainOf('https://example.com')).toBe('');
    expect(subdomainOf('https://example.com:8080/x')).toBe('');
    expect(subdomainOf('localhost')).toBe('');
    expect(subdomainOf('https://a.b.example.com')).toBe('a.b');
  });

  it('subdomainOf returns the leading label for one subdomain', () => {
    expect(subdomainOf('https://www.example.com')).toBe('www');
    expect(subdomainOf('https://api.example.com/v1')).toBe('api');
  });

  it('subdomainOf returns nested subdomain chain for multiple labels', () => {
    expect(subdomainOf('https://api.v2.example.com')).toBe('api.v2');
    expect(subdomainOf('https://a.b.c.d')).toBe('a.b');
  });

  it('subdomainOf preserves normalization of case, credentials, port and path', () => {
    expect(subdomainOf('https://user:pass@API.Example.COM:8443/path?q=1')).toBe('api');
    expect(subdomainOf('HTTP://WWW.EXAMPLE.COM/')).toBe('www');
    expect(subdomainOf('https://user@example.com')).toBe('');
  });

  it('hostOf boundary behavior on separators and empty authority', () => {
    expect(hostOf('https://sub.example.com/a')).toBe('sub.example.com');
    expect(hostOf('https://sub.example.com?x=1')).toBe('sub.example.com');
    expect(hostOf('https://sub.example.com#frag')).toBe('sub.example.com');
    expect(hostOf('https://sub.example.com:443')).toBe('sub.example.com');
  });
});
