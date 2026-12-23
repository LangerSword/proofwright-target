import { describe, expect, it } from 'vitest';
import { firstUrlSegment } from '../../src/urls/urlPath';

describe('firstUrlSegment (src/urls/urlPath.ts lines 20-22)', () => {
  it('returns empty string when the path has zero segments', () => {
    expect(firstUrlSegment('')).toBe('');
    expect(firstUrlSegment('https://a.com')).toBe('');
    expect(firstUrlSegment('https://a.com/')).toBe('');
  });

  it('returns the first segment when exactly one segment exists', () => {
    expect(firstUrlSegment('https://a.com/x')).toBe('x');
    expect(firstUrlSegment('/x')).toBe('x');
    expect(firstUrlSegment('x')).toBe('x');
  });

  it('returns only the first segment when multiple segments exist', () => {
    expect(firstUrlSegment('https://a.com/x/y/z')).toBe('x');
    expect(firstUrlSegment('/a/b')).toBe('a');
  });

  it('ignores leading slashes, query, fragment and trailing slashes', () => {
    expect(firstUrlSegment('https://a.com///first/second//')).toBe('first');
    expect(firstUrlSegment('https://a.com/first?x=1')).toBe('first');
    expect(firstUrlSegment('https://a.com/first#frag')).toBe('first');
    expect(firstUrlSegment('https://a.com/first?x=1#frag')).toBe('first');
    expect(firstUrlSegment('/first?')).toBe('first');
  });

  it('returns empty string for query-only, fragment-only or slash-only inputs', () => {
    expect(firstUrlSegment('?x=1')).toBe('');
    expect(firstUrlSegment('#frag')).toBe('');
    expect(firstUrlSegment('///')).toBe('');
    expect(firstUrlSegment('https://a.com/?x=1')).toBe('');
  });
});
