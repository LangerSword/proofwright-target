import { describe, expect, it } from 'vitest';
import { longestLineLength } from '../../src/strings/wrap';

describe('longestLineLength (src/strings/wrap.ts lines 28-32)', () => {
  it('returns 0 for the empty string', () => {
    expect(longestLineLength('')).toBe(0);
  });

  it('returns 1 for a single one-character line', () => {
    expect(longestLineLength('a')).toBe(1);
  });

  it('returns the full length of a single line with no newline', () => {
    expect(longestLineLength('hello')).toBe(5);
    expect(longestLineLength('hello world')).toBe(11);
  });

  it('keeps the first line when it is the longest (later lines strictly below)', () => {
    expect(longestLineLength('abcdef\nab\nabc')).toBe(6);
  });

  it('updates when a later line is strictly longer than an earlier line', () => {
    expect(longestLineLength('ab\nabcdef')).toBe(6);
  });

  it('updates when the last line is the longest', () => {
    expect(longestLineLength('a\nbb\nccc')).toBe(3);
  });

  it('returns the middle line length when the middle is the longest', () => {
    expect(longestLineLength('a\nbbbb\ncc')).toBe(4);
  });

  // Equality trace for line 30 `if (line.length > longest)`:
  // Input 'abc\nabc' -> input.split('\n') yields ['abc', 'abc'].
  // Original (>):  line 1: 3 > 0 true  -> longest = 3.
  //                line 2: 3 > 3 false -> longest stays 3.
  //                returns 3.
  // Mutant (>=):   line 1: 3 >= 0 true  -> longest = 3.
  //                line 2: 3 >= 3 true  -> longest = line.length = 3.
  //                returns 3.
  // Original and mutant both return 3: at equality the assignment writes the same
  // value `longest` already holds, so the ROR > -> >= mutant is equivalent here.
  it('returns the shared length on an equal-length line (strict > false at equality)', () => {
    expect(longestLineLength('abc\nabc')).toBe(3);
    expect(longestLineLength('')).toBe(0);
  });

  it('distinguishes longest-1, longest, and longest+1 around the current max', () => {
    // 0 -> 4 true; 3 > 4 false (one below); 4 > 4 false (equal); 5 > 4 true (one above).
    expect(longestLineLength('1234\n123\n1234\n12345')).toBe(5);
  });

  it('returns 0 when every line is empty', () => {
    expect(longestLineLength('\n\n')).toBe(0);
  });

  it('handles a leading empty line before a non-empty line', () => {
    expect(longestLineLength('\nabc')).toBe(3);
  });

  it('handles a trailing newline producing an empty final line', () => {
    expect(longestLineLength('hello\n')).toBe(5);
    expect(longestLineLength('a\n')).toBe(1);
  });

  it('counts whitespace-only lines by their exact length', () => {
    expect(longestLineLength('   \n \n')).toBe(3);
    expect(longestLineLength('a\t\nb')).toBe(2);
  });

  it('counts carriage returns left by CRLF when splitting on \\n', () => {
    expect(longestLineLength('abc\r\nde')).toBe(4);
  });

  it('measures UTF-16 code units because line.length is used', () => {
    expect(longestLineLength('😀')).toBe(2);
    expect(longestLineLength('😀\nabc')).toBe(3);
  });
});
