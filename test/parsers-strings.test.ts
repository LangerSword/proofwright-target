import { describe, expect, it } from 'vitest';
import { parseSemver, compareSemver } from '../src/parsers/semver';
import { encodeQueryParam, parseQueryString } from '../src/parsers/query';
import { parseCsvLine, parseCsv, toCsv } from '../src/parsers/csv';
import { slugify } from '../src/strings/slug';
import { countWords } from '../src/strings/words';
import { maskEmail } from '../src/strings/mask';

describe('parsers and strings', () => {
  it('parses semantic versions', () => {
    expect(parseSemver('v1.2.3')).toEqual({ major: 1, minor: 2, patch: 3 });
    expect(parseSemver('4.5.6')).toEqual({ major: 4, minor: 5, patch: 6 });
    expect(parseSemver('nope')).toBeNull();
  });

  it('encodes query parameters', () => {
    expect(encodeQueryParam(' a b ')).toBe('a%20b');
    expect(encodeQueryParam('x&y=1')).toBe('x%26y%3D1');
  });

  it('parses a CSV line including quotes', () => {
    expect(parseCsvLine('a,b,c')).toEqual(['a', 'b', 'c']);
    expect(parseCsvLine('"a,b",c')).toEqual(['a,b', 'c']);
    expect(parseCsvLine('"say ""hi""",x')).toEqual(['say "hi"', 'x']);
  });

  it('slugifies titles', () => {
    expect(slugify('Héllo, Wörld!')).toBe('hello-world');
    expect(slugify('  Already--Slugged  ')).toBe('already-slugged');
  });

  it('counts words', () => {
    expect(countWords('  one two\tthree ')).toBe(3);
    expect(countWords('   ')).toBe(0);
  });

  it('masks email local parts', () => {
    expect(maskEmail('alice@example.com')).toBe('a***@example.com');
    expect(maskEmail('a@b.co')).toBe('***');
  });

  it('compares semantic versions', () => {
    expect(compareSemver('1.2.3', '1.2.4')).toBe(-1);
    expect(compareSemver('2.0.0', '1.9.9')).toBe(1);
    expect(compareSemver('1.2.3', '1.2.3')).toBe(0);
    expect(compareSemver('1.3.0', '1.2.9')).toBe(1);
    expect(compareSemver('1.2.0', '1.2.9')).toBe(-1);
    expect(() => compareSemver('nope', '1.0.0')).toThrow();
  });

  it('parses query strings', () => {
    expect(parseQueryString('?a=1&b=two+words&flag')).toEqual({ a: '1', b: 'two words', flag: '' });
    expect(parseQueryString('')).toEqual({});
    expect(parseQueryString('?=skip&x=1')).toEqual({ x: '1' });
    expect(parseQueryString('a=1&&b=2')).toEqual({ a: '1', b: '2' });
  });

  it('parses and serializes multi-row CSV', () => {
    expect(parseCsv('a,b\n\nc,d')).toEqual([
      ['a', 'b'],
      ['c', 'd'],
    ]);
    expect(parseCsv('')).toEqual([]);
    expect(toCsv([['a,b', 'c'], ['x', '"quoted"']])).toBe('"a,b",c\nx,"""quoted"""');
  });
});
