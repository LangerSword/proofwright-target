import { describe, expect, it } from 'vitest';
import { runLengthDecode } from '../../src/encoding/runLength';

describe('runLengthDecode (src/encoding/runLength.ts lines 18-23)', () => {
  it('decodes each character repeated by its count in order', () => {
    expect(runLengthDecode('a3b2c1')).toBe('aaabbc');
    expect(runLengthDecode('x1y1')).toBe('xy');
  });

  it('returns null for empty input (no matches, out stays empty)', () => {
    expect(runLengthDecode('')).toBeNull();
  });

  it('returns null when input contains no character+digits pair', () => {
    expect(runLengthDecode('abc')).toBeNull();
    expect(runLengthDecode('xyz')).toBeNull();
    expect(runLengthDecode('a')).toBeNull();
    expect(runLengthDecode('123')).toBe('1'.repeat(23));
  });

  it('handles multi-digit counts and converts them with Number', () => {
    expect(runLengthDecode('a12')).toBe('a'.repeat(12));
    expect(runLengthDecode('z10a2')).toBe('z'.repeat(10) + 'aa');
  });

  it('handles leading zeros and count zero', () => {
    expect(runLengthDecode('a03')).toBe('aaa');
    expect(runLengthDecode('a0')).toBeNull();
    expect(runLengthDecode('a0b1')).toBe('b');
  });

  it('matches repeated identical characters greedily as a single count', () => {
    expect(runLengthDecode('11')).toBe('1');
    expect(runLengthDecode('22')).toBe('2'.repeat(2));
    expect(runLengthDecode('1a1')).toBe('a');
  });

  it('ignores text between matches while processing all global matches', () => {
    expect(runLengthDecode('a2-junk-b3!')).toBe('aa' + 'bbb');
    expect(runLengthDecode('!c2@@d1##')).toBe('cc' + 'd');
  });

  it('matches any non-newline character as the repeat unit', () => {
    expect(runLengthDecode('.2-1 1')).toBe('..- ');
  });

  it('returns null when a newline precedes the digits (dot does not match newline)', () => {
    expect(runLengthDecode('\n2')).toBeNull();
  });
});
