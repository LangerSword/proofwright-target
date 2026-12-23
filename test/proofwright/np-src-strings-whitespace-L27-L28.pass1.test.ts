import { describe, expect, it } from 'vitest';
import { hasMixedIndentation } from '../../src/strings/whitespace';

describe('hasMixedIndentation (src/strings/whitespace.ts lines 27-28)', () => {
  it('returns true when one line starts with a space and another starts with a tab', () => {
    expect(hasMixedIndentation(' one\n\ttwo')).toBe(true);
    expect(hasMixedIndentation('\ttwo\n one')).toBe(true);
    expect(hasMixedIndentation(' a\n\tb\nc')).toBe(true);
  });

  it('returns false when only the space check is true (space lines, no tab-leading line)', () => {
    expect(hasMixedIndentation(' one\n  two')).toBe(false);
    expect(hasMixedIndentation('   ')).toBe(false);
    expect(hasMixedIndentation('one\n two')).toBe(false);
  });

  it('returns false when only the tab check is true (tab lines, no space-leading line)', () => {
    expect(hasMixedIndentation('\tone\n\t\ttwo')).toBe(false);
    expect(hasMixedIndentation('\t')).toBe(false);
    expect(hasMixedIndentation('one\n\ttwo')).toBe(false);
  });

  it('returns false when neither check is true (unindented lines or empty input)', () => {
    expect(hasMixedIndentation('one\ntwo')).toBe(false);
    expect(hasMixedIndentation('')).toBe(false);
    expect(hasMixedIndentation('\n')).toBe(false);
    expect(hasMixedIndentation('one')).toBe(false);
  });

  it('distinguishes leading whitespace from internal whitespace', () => {
    expect(hasMixedIndentation('one\t two')).toBe(false);
    expect(hasMixedIndentation('one \ttwo')).toBe(false);
    expect(hasMixedIndentation(' \t')).toBe(false);
    expect(hasMixedIndentation('\t ')).toBe(false);
    expect(hasMixedIndentation('\tone\n ')).toBe(true);
  });
});
