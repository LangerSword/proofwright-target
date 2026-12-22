import { describe, expect, it } from 'vitest';
import { checksumBucket, sumChecksum } from '../../src/encoding/checksum';

describe('checksumBucket (src/encoding/checksum.ts lines 23-27)', () => {
  it('pins sum=0 below the 10 boundary to low', () => {
    expect(sumChecksum('')).toBe(0);
    expect(checksumBucket('')).toBe('low');
  });

  it('pins sum=8 below the 10 boundary to low', () => {
    expect(sumChecksum('abc')).toBe(8);
    expect(checksumBucket('abc')).toBe('low');
  });

  it('pins sum=9 (boundary 10 minus one) to low', () => {
    // '\t' has charCodeAt(0) === 9, so sumChecksum('\t') === 9
    expect(sumChecksum('\t')).toBe(9);
    expect(checksumBucket('\t')).toBe('low');
  });

  it('pins sum=10 (exact boundary at line 24: sum < 10 is false, line 25: sum < 40 is true) to mid', () => {
    // '\n' has charCodeAt(0) === 10, so sumChecksum('\n') === 10
    expect(sumChecksum('\n')).toBe(10);
    expect(checksumBucket('\n')).toBe('mid');
  });

  it('pins sum=11 just above the 10 boundary to mid', () => {
    // '\v' has charCodeAt(0) === 11
    expect(sumChecksum('\v')).toBe(11);
    expect(checksumBucket('\v')).toBe('mid');
  });

  it('pins sum=39 (boundary 40 minus one) to mid', () => {
    // "'" has charCodeAt(0) === 39
    expect(sumChecksum("'")).toBe(39);
    expect(checksumBucket("'")).toBe('mid');
  });

  it('pins sum=40 (exact boundary at line 25: sum < 40 is false, line 26: sum < 80 is true) to high', () => {
    // '(' has charCodeAt(0) === 40
    expect(sumChecksum('(')).toBe(40);
    expect(checksumBucket('(')).toBe('high');
  });

  it('pins sum=41 just above the 40 boundary to high', () => {
    // ')' has charCodeAt(0) === 41
    expect(sumChecksum(')')).toBe(41);
    expect(checksumBucket(')')).toBe('high');
  });

  it('pins sum=79 (boundary 80 minus one) to high', () => {
    // 'O' has charCodeAt(0) === 79
    expect(sumChecksum('O')).toBe(79);
    expect(checksumBucket('O')).toBe('high');
  });

  it('pins sum=80 (exact boundary at line 26: sum < 80 is false, line 27 returns max) to max', () => {
    // 'P' has charCodeAt(0) === 80
    expect(sumChecksum('P')).toBe(80);
    expect(checksumBucket('P')).toBe('max');
  });

  it('pins sum=81 just above the 80 boundary to max', () => {
    // 'Q' has charCodeAt(0) === 81
    expect(sumChecksum('Q')).toBe(81);
    expect(checksumBucket('Q')).toBe('max');
  });

  it('pins the maximum sum=96 (after mod 97) to max', () => {
    // '`' has charCodeAt(0) === 96
    expect(sumChecksum('`')).toBe(96);
    expect(checksumBucket('`')).toBe('max');
  });
});
