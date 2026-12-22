import { describe, expect, it } from 'vitest';
import { relativeDepth } from '../../src/urls/relativeUrl';

describe('relativeDepth (src/urls/relativeUrl.ts lines 13-16)', () => {
  it('returns 0 for non-relative inputs (scheme URL, protocol-relative, empty)', () => {
    expect(relativeDepth('https://x.com/a/b')).toBe(0);
    expect(relativeDepth('mailto:a@b.com')).toBe(0);
    expect(relativeDepth('//cdn.x.com/a/b')).toBe(0);
    expect(relativeDepth('')).toBe(0);
  });

  it('counts non-empty, non-dot, non-parent segments for plain relative paths', () => {
    expect(relativeDepth('a')).toBe(1);
    expect(relativeDepth('a/b')).toBe(2);
    expect(relativeDepth('a/b/c')).toBe(3);
    expect(relativeDepth('docs/guide/index.html')).toBe(3);
  });

  it('returns 0 when the path has only empty split parts', () => {
    expect(relativeDepth('/')).toBe(0);
    expect(relativeDepth('///')).toBe(0);
  });

  it('ignores empty parts produced by repeated or boundary slashes', () => {
    expect(relativeDepth('/a')).toBe(1);
    expect(relativeDepth('a/')).toBe(1);
    expect(relativeDepth('/a/')).toBe(1);
    expect(relativeDepth('a//b')).toBe(2);
    expect(relativeDepth('a///b//c/')).toBe(3);
  });

  it('subtracts each ".." segment from the depth', () => {
    expect(relativeDepth('..')).toBe(-1);
    expect(relativeDepth('../..')).toBe(-2);
    expect(relativeDepth('../..//..')).toBe(-3);
    expect(relativeDepth('a/..')).toBe(0);
    expect(relativeDepth('a/../b')).toBe(1);
    expect(relativeDepth('a/b/../../c')).toBe(1);
    expect(relativeDepth('a/../../b')).toBe(0);
  });

  it('excludes "." segments from the count', () => {
    expect(relativeDepth('.')).toBe(0);
    expect(relativeDepth('./a')).toBe(1);
    expect(relativeDepth('a/./b')).toBe(2);
    expect(relativeDepth('./a/./b/.')).toBe(2);
    expect(relativeDepth('./../a')).toBe(0);
  });

  it('isolates each part of the line-15 predicate: length > 0 && part !== ".." && part !== "."', () => {
    // length > 0 false (empty part) while other checks would fail/pass: not counted
    expect(relativeDepth('a//b')).toBe(2);
    // length > 0 true (failed), part !== '..' true, part !== '.' true: counted
    expect(relativeDepth('ab')).toBe(1);
    // length > 0 true, part !== '..' false: excluded
    expect(relativeDepth('a/../b')).toBe(1);
    // length > 0 true, part !== '..' true, part !== '.' false: excluded
    expect(relativeDepth('a/./b')).toBe(2);
    // one-char segment 'a' passes all checks: counted (boundary at length 1 vs 0)
    expect(relativeDepth('a')).toBe(1);
    // multi-dot segment '...' is neither '..' nor '.' so it is counted
    expect(relativeDepth('...')).toBe(1);
    expect(relativeDepth('..../a')).toBe(2);
  });

  it('treats a single-character segment as length 1 (adjacent to length-0 empty part)', () => {
    expect(relativeDepth('a/xy')).toBe(2);
    expect(relativeDepth('x/y/z')).toBe(3);
  });
});
