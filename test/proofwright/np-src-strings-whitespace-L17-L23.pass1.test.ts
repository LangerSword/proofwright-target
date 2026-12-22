import { describe, expect, it } from 'vitest';
import { indentationWidth } from '../../src/strings/whitespace';

describe('indentationWidth (src/strings/whitespace.ts lines 17-23)', () => {
  it('returns 0 for an empty string (loop executes zero times)', () => {
    expect(indentationWidth('')).toBe(0);
  });

  it('returns 0 when the line starts with a non-whitespace character', () => {
    expect(indentationWidth('hello')).toBe(0);
    expect(indentationWidth('0 leading space')).toBe(0);
  });

  it('counts a single leading space as 1', () => {
    expect(indentationWidth(' ')).toBe(1);
    expect(indentationWidth(' a')).toBe(1);
  });

  it('counts a single leading tab as 4', () => {
    expect(indentationWidth('\t')).toBe(4);
    expect(indentationWidth('\ta')).toBe(4);
  });

  it('counts consecutive spaces one each', () => {
    expect(indentationWidth('   ')).toBe(3);
    expect(indentationWidth('   x')).toBe(3);
  });

  it('counts consecutive tabs four each', () => {
    expect(indentationWidth('\t\t')).toBe(8);
    expect(indentationWidth('\t\tx')).toBe(8);
  });

  it('adds spaces and tabs in mixed order', () => {
    expect(indentationWidth(' \t ')).toBe(6);
    expect(indentationWidth('\t \t')).toBe(9);
    expect(indentationWidth('  \t\t x')).toBe(11);
  });

  it('stops at the first non-space, non-tab character', () => {
    expect(indentationWidth('  x\t')).toBe(2);
    expect(indentationWidth('\t\tx   ')).toBe(8);
    expect(indentationWidth(' \tx\t\t')).toBe(5);
  });

  it('treats other whitespace characters as non-indentation and breaks', () => {
    expect(indentationWidth('\n\t')).toBe(0);
    expect(indentationWidth('\r ')).toBe(0);
    expect(indentationWidth(' \n\t')).toBe(1);
  });
});
