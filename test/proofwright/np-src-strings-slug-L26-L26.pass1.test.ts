import { describe, expect, it } from 'vitest';
import { slugEquals } from '../../src/strings/slug';

describe('slugEquals (src/strings/slug.ts line 26)', () => {
  it('returns true when both inputs are identical', () => {
    expect(slugEquals('hello-world', 'hello-world')).toBe(true);
    expect(slugEquals('abc', 'abc')).toBe(true);
  });

  it('returns true at the empty-string boundary for both sides', () => {
    expect(slugEquals('', '')).toBe(true);
  });

  it('returns true when distinct inputs normalize to the same slug', () => {
    expect(slugEquals('Hello World', 'hello-world')).toBe(true);
    expect(slugEquals('  Hello, World!  ', 'hello world')).toBe(true);
    expect(slugEquals('Café au lait', 'cafe-au-lait')).toBe(true);
    expect(slugEquals('A_B', 'a-b')).toBe(true);
  });

  it('returns false when only one side is empty', () => {
    expect(slugEquals('', 'abc')).toBe(false);
    expect(slugEquals('abc', '')).toBe(false);
  });

  it('returns false when slugs differ', () => {
    expect(slugEquals('hello-world', 'hello-worlds')).toBe(false);
    expect(slugEquals('abc', 'abd')).toBe(false);
    expect(slugEquals('hello-world', 'hello-world-2')).toBe(false);
  });

  it('treats punctuation-only inputs as equal to the empty string', () => {
    expect(slugEquals('!!!', '')).toBe(true);
    expect(slugEquals('', '---')).toBe(true);
  });

  it('returns true when both inputs slugify to empty', () => {
    expect(slugEquals('!!!', '---')).toBe(true);
  });
});
