import { describe, expect, it } from 'vitest';
import { isRunLengthCompact, runLengthEncode } from '../../src/encoding/runLength';

describe('isRunLengthCompact (src/encoding/runLength.ts line 32)', () => {
  it('exits when encoded length equals input length (strict > vs >= boundary at col 22)', () => {
    // 'xx': input.length 2, encoded 'x2'.length 2 -> left > right is false (equal boundary).
    // With left >= right it would be true and return true instead of false.
    expect(runLengthEncode('xx')).toBe('x2');
    expect(isRunLengthCompact('xx')).toBe(false);
    // 'ab': input.length 2, encoded 'a1b1'.length 4 -> left > right false for a different reason.
    expect(isRunLengthCompact('ab')).toBe(false);
  });

  it('applies strict < on encoded vs input length at equality (col 59 boundary)', () => {
    // encoded length 2, input length 2 -> '<' is false; '<=' would make this true.
    expect(runLengthEncode('xy').length).toBe(4);
    expect(isRunLengthCompact('xy')).toBe(false);
  });

  it('requires the second clause (&& vs ||) when encoded length is longer than input', () => {
    // Second clause false while input.length > 0 true: 'a1b1c1' length 6 > 3.
    expect(runLengthEncode('abc')).toBe('a1b1c1');
    expect(isRunLengthCompact('abc')).toBe(false);
    // First clause true and second clause true: 'aaaaaaaaaa' encoded 'a10' length 3 < 10.
    expect(runLengthEncode('aaaaaaaaaa')).toBe('a10');
    expect(isRunLengthCompact('aaaaaaaaaa')).toBe(true);
  });

  it('returns false for empty input where the first > operand is false', () => {
    expect(runLengthEncode('')).toBe('');
    expect(isRunLengthCompact('')).toBe(false);
  });

  it('returns true only when encoded output is strictly shorter than input', () => {
    // input 3, encoded 'a3'.length 2 < 3
    expect(runLengthEncode('aaa')).toBe('a3');
    expect(isRunLengthCompact('aaa')).toBe(true);
    // input 4, encoded 'a2b2'.length 4 -> not strictly shorter
    expect(runLengthEncode('aabb')).toBe('a2b2');
    expect(isRunLengthCompact('aabb')).toBe(false);
  });
});
