import { describe, expect, it } from 'vitest';
import { isValidEmail } from '../src/validators/email';
import { urlPathSegments, urlDepth, urlBasename, isDeepUrl, firstUrlSegment } from '../src/urls/urlPath';
import { stripHtmlTags, containsHtmlTag } from '../src/encoding/htmlEntities';
import { baseName, extensionOf, stemOf, isHiddenPath } from '../src/formatters/filePathLabel';
import { formatIndianGrouping, groupThousands, isGroupedNumber } from '../src/formatters/numberGroup';
import { base64Padding, isBase64Shape } from '../src/encoding/base64Encoding';
import { toKebabCase, toSnakeCase, toPascalCase, caseStyle } from '../src/strings/caseConversions';
import { slugify, uniqueSlug, isSlug, slugSegments, slugEquals } from '../src/strings/slug';
import { sanitizeUrlPath, isSafeUrlPath, urlSlugPart, hasUnsafePathSegment } from '../src/urls/sanitizeUrl';
import { joinUrl, joinUrlSegments, isAbsoluteUrl, ensureHttps } from '../src/urls/joinUrl';
import { stripTrailingSlash, ensureTrailingSlash, normalizeSlashes, isRootPath, slashCount } from '../src/urls/normalizeUrl';
import { resolveRelative, isRelativeUrl, relativeDepth, isParentRelative } from '../src/urls/relativeUrl';
import { sortLetters, isAnagram, sharedLetterCount } from '../src/strings/anagram';

describe('sonar-clean edge branches', () => {
  it('email rejects whitespace controls, unicode spaces, repeated @, missing tld, overlong', () => {
    expect(isValidEmail('a@b.co')).toBe(true);
    expect(isValidEmail('first.last@sub.domain.org')).toBe(true);
    expect(isValidEmail('a\tb@c.co')).toBe(false);
    expect(isValidEmail('a@b\u00a0co')).toBe(false);
    expect(isValidEmail('a@b\u2003co')).toBe(false);
    expect(isValidEmail('a@@b.co')).toBe(false);
    expect(isValidEmail('a@b')).toBe(false);
    expect(isValidEmail('a@b.c')).toBe(false);
    expect(isValidEmail('a@.co')).toBe(false);
    expect(isValidEmail('@b.co')).toBe(false);
    expect(isValidEmail(`a@${'b'.repeat(250)}.co`)).toBe(false);
  });

  it('urlPath strips scheme, host, query and hash in linear scans', () => {
    expect(urlPathSegments('https://ex.com/a/b?x=1#y')).toEqual(['a', 'b']);
    expect(urlPathSegments('HTTP://EX.com/Path')).toEqual(['Path']);
    expect(urlPathSegments('https://ex.com')).toEqual([]);
    expect(urlPathSegments('//host/path')).toEqual(['host', 'path']);
    expect(urlPathSegments('a/b/c')).toEqual(['a', 'b', 'c']);
    expect(urlPathSegments('1http://h/a')).toEqual(['1http:', 'h', 'a']);
    expect(urlPathSegments('mailto:a@b')).toEqual(['mailto:a@b']);
    expect(urlPathSegments('https://h/a#b?c')).toEqual(['a']);
    expect(urlPathSegments('scheme+x://h/a')).toEqual(['a']);
    expect(urlDepth('https://ex.com/a/b/c')).toBe(3);
    expect(urlBasename('https://ex.com/a/b.ts')).toBe('b.ts');
    expect(firstUrlSegment('/one/two')).toBe('one');
    expect(isDeepUrl('https://ex.com/a/b/c')).toBe(true);
  });

  it('stripHtmlTags handles empty tags, unterminated tags and nested angle text', () => {
    expect(stripHtmlTags('<b>hi</b>')).toBe('hi');
    expect(stripHtmlTags('a<>b')).toBe('a<>b');
    expect(stripHtmlTags('a<')).toBe('a<');
    expect(stripHtmlTags('a<b')).toBe('a<b');
    expect(stripHtmlTags('<a <b>>')).toBe('>');
    expect(stripHtmlTags('<p>one</p><p>two</p>')).toBe('onetwo');
    expect(containsHtmlTag('<div>x</div>')).toBe(true);
  });

  it('path helpers strip repeated trailing slashes and backslashes', () => {
    expect(baseName('a/b/c.ts')).toBe('c.ts');
    expect(baseName('a/b///')).toBe('b');
    expect(baseName('///')).toBe('');
    expect(baseName('c:\\x\\y.ts')).toBe('y.ts');
    expect(extensionOf('a/b.tar.GZ')).toBe('gz');
    expect(stemOf('a/b.ts')).toBe('b');
    expect(isHiddenPath('.env')).toBe(true);
  });

  it('indian grouping matches reference for positives and negatives', () => {
    expect(formatIndianGrouping(12345)).toBe('12,345');
    expect(formatIndianGrouping(123456)).toBe('1,23,456');
    expect(formatIndianGrouping(10000000)).toBe('1,00,00,000');
    expect(formatIndianGrouping(-123456)).toBe('-1,23,456');
    expect(formatIndianGrouping(999)).toBe('999');
    expect(groupThousands(1234567)).toBe('1,234,567');
    expect(isGroupedNumber('1,234')).toBe(false);
    expect(isGroupedNumber('123,456')).toBe(true);
  });

  it('base64 padding counts trailing equals with a loop', () => {
    expect(base64Padding('QQ==')).toBe(2);
    expect(base64Padding('QUI=')).toBe(1);
    expect(base64Padding('QUJD')).toBe(0);
    expect(base64Padding('QQ== ')).toBe(0);
    expect(isBase64Shape('QUJD')).toBe(true);
  });

  it('case and slug helpers trim leading and trailing separators', () => {
    expect(toKebabCase('--Hello World--')).toBe('hello-world');
    expect(toKebabCase('--a--b--')).toBe('a-b');
    expect(toKebabCase('///a//b///')).toBe('///a//b///');
    expect(toSnakeCase('Foo Bar')).toBe('foo_bar');
    expect(toPascalCase('--foo-bar--')).toBe('FooBar');
    expect(caseStyle('snake_case')).toBe('snake');
    expect(slugify('Café Déjà Vu')).toBe('cafe-deja-vu');
    expect(slugify('---')).toBe('');
    expect(uniqueSlug('a', ['a', 'a-2'])).toBe('a-3');
    expect(isSlug('a-b')).toBe(true);
    expect(slugSegments('a--b')).toEqual(['a', 'b']);
    expect(slugEquals('A B', 'a-b')).toBe(true);
  });

  it('sanitizeUrlPath trims mixed slash and dash edges', () => {
    expect(sanitizeUrlPath('  /Hello World/  ')).toBe('hello-world');
    expect(sanitizeUrlPath('--/a/b/--')).toBe('a/b');
    expect(sanitizeUrlPath('///')).toBe('');
    expect(isSafeUrlPath('a/b')).toBe(true);
    expect(urlSlugPart('a/b')).toBe('a-b');
    expect(hasUnsafePathSegment('a/../b')).toBe(true);
  });

  it('url joiners handle empty and all-slash inputs', () => {
    expect(joinUrl('https://x.com///', '///a/b')).toBe('https://x.com/a/b');
    expect(joinUrl('///', 'a')).toBe('/a');
    expect(joinUrl('https://x.com', '')).toBe('https://x.com');
    expect(joinUrl('', '')).toBe('/');
    expect(joinUrlSegments(['/a/', '//b//', '/'])).toBe('/a/b');
    expect(joinUrlSegments(['/', '///'])).toBe('/');
    expect(isAbsoluteUrl('https://x')).toBe(true);
    expect(ensureHttps('http://x')).toBe('https://x');
  });

  it('normalize helpers strip all trailing slashes and detect root', () => {
    expect(stripTrailingSlash('a/b///')).toBe('a/b');
    expect(stripTrailingSlash('///')).toBe('');
    expect(isRootPath('///')).toBe(true);
    expect(isRootPath('/a')).toBe(false);
    expect(ensureTrailingSlash('')).toBe('/');
    expect(normalizeSlashes('a//b///c')).toBe('a/b/c');
    expect(slashCount('a/b/c')).toBe(2);
  });

  it('relative resolution strips ./ and leading slashes', () => {
    expect(resolveRelative('https://x.com///', './a/b')).toBe('https://x.com/a/b');
    expect(resolveRelative('https://x.com', '/a')).toBe('https://x.com/a');
    expect(resolveRelative('https://x.com', '///a')).toBe('///a');
    expect(resolveRelative('https://x.com', '././a')).toBe('https://x.com/./a');
    expect(resolveRelative('https://x.com', 'https://y/z')).toBe('https://y/z');
    expect(isRelativeUrl('a/b')).toBe(true);
    expect(isRelativeUrl('//host')).toBe(false);
    expect(relativeDepth('../a/b')).toBe(1);
    expect(isParentRelative('../a')).toBe(true);
  });

  it('anagram sorting uses an explicit comparator', () => {
    expect(sortLetters('Listen')).toBe('eilnst');
    expect(sortLetters('cba')).toBe('abc');
    expect(isAnagram('Dormitory', 'dirtyroom')).toBe(true);
    expect(sharedLetterCount('aab', 'abb')).toBe(2);
  });
});
