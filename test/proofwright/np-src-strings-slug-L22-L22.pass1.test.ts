import { describe, expect, it } from 'vitest';
import { slugSegments } from '../../src/strings/slug';

describe('slugSegments (src/strings/slug.ts line 22)', () => {
  it('filters out empty parts produced by consecutive and edge hyphens', () => {
    expect(slugSegments('a--b-')).toEqual(['a', 'b']);
    expect(slugSegments('--hello--world--')).toEqual(['hello', 'world']);
    expect(slugSegments('single')).toEqual(['single']);
  });

  it('returns an empty array for empty, single-hyphen and all-hyphen input', () => {
    expect(slugSegments('')).toEqual([]);
    expect(slugSegments('-')).toEqual([]);
    expect(slugSegments('---')).toEqual([]);
  });
});
