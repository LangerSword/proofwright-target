import { describe, expect, it } from 'vitest';
import { leetRatio } from '../../src/encoding/leetspeak';

describe('leetRatio (src/encoding/leetspeak.ts lines 20-22)', () => {
  it('returns 0 for the empty string (length === 0 boundary)', () => {
    expect(leetRatio('')).toBe(0);
  });

  it('computes ratio for non-empty input just above the length boundary', () => {
    expect(leetRatio('a')).toBe(1);
    expect(leetRatio('b')).toBe(0);
  });

  it('maps each leetspeak letter a/e/i/o/s/t to a mapped count of 1', () => {
    // LEET_MAP = { a: '4', e: '3', i: '1', o: '0', s: '5', t: '7' }
    expect(leetRatio('a')).toBe(1);
    expect(leetRatio('e')).toBe(1);
    expect(leetRatio('i')).toBe(1);
    expect(leetRatio('o')).toBe(1);
    expect(leetRatio('s')).toBe(1);
    expect(leetRatio('t')).toBe(1);
  });

  it('treats non-mapped letters as unmapped (filter comparison false)', () => {
    expect(leetRatio('b')).toBe(0);
    expect(leetRatio('z')).toBe(0);
    expect(leetRatio('bcdfg')).toBe(0);
  });

  it('treats digits and symbols as unmapped (only LEET_MAP keys count)', () => {
    expect(leetRatio('4')).toBe(0);
    expect(leetRatio('3')).toBe(0);
    expect(leetRatio('0')).toBe(0);
    expect(leetRatio('1')).toBe(0);
    expect(leetRatio('5')).toBe(0);
    expect(leetRatio('7')).toBe(0);
    expect(leetRatio('!')).toBe(0);
  });

  it('lowercases input before mapping while dividing by original length', () => {
    expect(leetRatio('A')).toBe(1);
    expect(leetRatio('E')).toBe(1);
    expect(leetRatio('I')).toBe(1);
    expect(leetRatio('O')).toBe(1);
    expect(leetRatio('S')).toBe(1);
    expect(leetRatio('T')).toBe(1);
    expect(leetRatio('Ab')).toBe(0.5);
    expect(leetRatio('aB')).toBe(0.5);
  });

  it('counts mixed mapped/unmapped characters and divides by total length', () => {
    expect(leetRatio('ab')).toBe(0.5);
    expect(leetRatio('abbb')).toBe(0.25);
    expect(leetRatio('aeiost')).toBe(1);
    expect(leetRatio('aeiostb')).toBe(0.86);
  });

  it('rounds the percentage to two decimal places with Math.round', () => {
    // 1/3 * 100 = 33.333... -> 33 -> 0.33
    expect(leetRatio('abb')).toBe(0.33);
    // 2/3 * 100 = 66.666... -> 67 -> 0.67
    expect(leetRatio('aab')).toBe(0.67);
    // 1/8 * 100 = 12.5 -> Math.round(12.5) = 13 -> 0.13
    expect(leetRatio('abbbbbbb')).toBe(0.13);
    // 7/8 * 100 = 87.5 -> Math.round(87.5) = 88 -> 0.88
    expect(leetRatio('aaaaaaab')).toBe(0.88);
    // 6/7 * 100 = 85.714... -> 86 -> 0.86
    expect(leetRatio('aeiostb')).toBe(0.86);
  });

  it('handles all-mapped multi-character input', () => {
    expect(leetRatio('aeiost')).toBe(1);
    expect(leetRatio('AEIOST')).toBe(1);
    expect(leetRatio('leet')).toBe(0.75);
  });

  it('fallthrough: input with no leet letters returns 0', () => {
    expect(leetRatio('hello')).toBe(0.4);
    expect(leetRatio('xyz')).toBe(0);
  });
});
