import { describe, expect, it } from 'vitest';
import {
  isAbsolutePath,
  parsePathParts,
  pathBasename,
  pathDepth,
} from '../../src/parsers/pathParts';

describe('path parts (src/parsers/pathParts.ts lines 1-18)', () => {
  it('parsePathParts normalizes separators and drops empty/dot segments', () => {
    expect(parsePathParts('a//b/./c/')).toEqual(['a', 'b', 'c']);
    expect(parsePathParts('./a/../b')).toEqual(['a', '..', 'b']); // no segment collapsing
    expect(parsePathParts('C:\\x\\y')).toEqual(['C:', 'x', 'y']);
    expect(parsePathParts('')).toEqual([]);
    expect(parsePathParts('/')).toEqual([]);
  });

  it('pathBasename, pathDepth, and isAbsolutePath agree with the parts', () => {
    expect(pathBasename('/a/b/c.txt')).toBe('c.txt');
    expect(pathBasename('/a/b/')).toBe('b');
    expect(pathBasename('')).toBe('');
    expect(pathDepth('/a/b/c')).toBe(3);
    expect(pathDepth('')).toBe(0);
    expect(isAbsolutePath('/a/b')).toBe(true);
    expect(isAbsolutePath('C:\\a\\b')).toBe(true);
    expect(isAbsolutePath('C:a/b')).toBe(false); // drive-relative, no separator after colon
    expect(isAbsolutePath('a/b')).toBe(false);
  });
});
