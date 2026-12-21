import { describe, expect, it } from 'vitest';
import { joinUrl, joinUrlSegments } from '../src/urls/joinUrl';
import { stripTrailingSlash, ensureTrailingSlash, normalizeSlashes } from '../src/urls/normalizeUrl';
import { hostOf, domainOf } from '../src/urls/hostFromUrl';
import { countQueryParams, addQueryParam } from '../src/urls/queryParams';
import { urlPathSegments, urlDepth, urlBasename } from '../src/urls/urlPath';
import { urlExtension, hasUrlExtension } from '../src/urls/urlExtension';
import { sanitizeUrlPath, isSafeUrlPath, urlSlugPart } from '../src/urls/sanitizeUrl';
import { isRelativeUrl, resolveRelative } from '../src/urls/relativeUrl';
import { urlPort, hasExplicitPort, formatAuthority } from '../src/urls/portUrl';
import { protocolOf, isSecureUrl } from '../src/urls/protocolUrl';

describe('urls extras', () => {
  it('joins URL bases and paths', () => {
    expect(joinUrl('https://example.com/', '/api')).toBe('https://example.com/api');
    expect(joinUrl('', 'a')).toBe('/a');
    expect(joinUrl('https://x.com', '')).toBe('https://x.com');
    expect(joinUrlSegments(['/a/', 'b', ''])).toBe('/a/b');
  });

  it('normalizes URL slashes', () => {
    expect(stripTrailingSlash('https://a.com/x//')).toBe('https://a.com/x');
    expect(stripTrailingSlash('https://a.com')).toBe('https://a.com');
    expect(ensureTrailingSlash('https://a.com')).toBe('https://a.com/');
    expect(ensureTrailingSlash('')).toBe('/');
    expect(normalizeSlashes('/a//b///c')).toBe('/a/b/c');
  });

  it('extracts hosts and domains from URLs', () => {
    expect(hostOf('https://user@Example.COM:8080/path?q=1')).toBe('example.com');
    expect(hostOf('http://localhost')).toBe('localhost');
    expect(domainOf('https://api.example.com/v1')).toBe('example.com');
    expect(domainOf('http://localhost:3000')).toBe('localhost');
  });

  it('counts and adds query parameters', () => {
    expect(countQueryParams('?a=1&b=2')).toBe(2);
    expect(countQueryParams('')).toBe(0);
    expect(countQueryParams('?')).toBe(0);
    expect(addQueryParam('', 'a b', '1')).toBe('?a%20b=1');
    expect(addQueryParam('?x=1', 'y', '2')).toBe('?x=1&y=2');
  });

  it('inspects URL path segments', () => {
    expect(urlPathSegments('https://a.com/x/y?z=1')).toEqual(['x', 'y']);
    expect(urlDepth('https://a.com/')).toBe(0);
    expect(urlBasename('https://a.com/x/file.txt')).toBe('file.txt');
    expect(urlBasename('https://a.com')).toBe('');
  });

  it('reads URL file extensions', () => {
    expect(urlExtension('https://a.com/img/photo.JPG?size=2')).toBe('jpg');
    expect(urlExtension('https://a.com/about')).toBe('');
    expect(hasUrlExtension('https://a.com/a.pdf', '.PDF')).toBe(true);
    expect(hasUrlExtension('https://a.com/a.pdf', 'txt')).toBe(false);
  });

  it('sanitizes URL path strings', () => {
    expect(sanitizeUrlPath(' Hello World/Path! ')).toBe('hello-world/path');
    expect(isSafeUrlPath('a/b')).toBe(true);
    expect(isSafeUrlPath('../x')).toBe(false);
    expect(urlSlugPart('A/B C')).toBe('a-b-c');
  });

  it('resolves relative URL targets', () => {
    expect(isRelativeUrl('/a/b')).toBe(true);
    expect(isRelativeUrl('https://x.com')).toBe(false);
    expect(isRelativeUrl('//cdn.x.com/a')).toBe(false);
    expect(resolveRelative('https://a.com/docs/', './guide')).toBe('https://a.com/docs/guide');
    expect(resolveRelative('https://a.com/docs', '/abs')).toBe('https://a.com/docs/abs');
    expect(resolveRelative('https://a.com', 'https://b.com')).toBe('https://b.com');
  });

  it('reads and formats URL ports', () => {
    expect(urlPort('https://a.com:8443/x')).toBe(8443);
    expect(urlPort('https://a.com/x')).toBeNull();
    expect(urlPort('https://a.com:99999/')).toBeNull();
    expect(hasExplicitPort('http://a.com:80')).toBe(true);
    expect(formatAuthority('a.com', 8080)).toBe('a.com:8080');
    expect(formatAuthority('a.com', null)).toBe('a.com');
  });

  it('detects URL protocols and security', () => {
    expect(protocolOf('HTTPS://a.com')).toBe('https');
    expect(protocolOf('mailto:a@b.com')).toBe('');
    expect(isSecureUrl('https://a.com')).toBe(true);
    expect(isSecureUrl('http://a.com')).toBe(false);
    expect(isSecureUrl('wss://a.com')).toBe(true);
  });
});
