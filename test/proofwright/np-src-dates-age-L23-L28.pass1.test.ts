import { describe, expect, it } from 'vitest';
import { nextBirthday } from '../../src/dates/age';

describe('nextBirthday (src/dates/age.ts lines 23-28)', () => {
  it('returns the candidate when from is exactly the birthday at midnight UTC (boundary equality)', () => {
    const birth = new Date(Date.UTC(1990, 4, 15));
    const from = new Date(Date.UTC(2024, 4, 15));
    const result = nextBirthday(birth, from);
    expect(result.getTime()).toBe(Date.UTC(2024, 4, 15));
  });

  it('returns the candidate when from is 1 ms before the birthday (just before boundary)', () => {
    const birth = new Date(Date.UTC(1990, 4, 15));
    const from = new Date(Date.UTC(2024, 4, 14, 23, 59, 59, 999));
    const result = nextBirthday(birth, from);
    expect(result.getTime()).toBe(Date.UTC(2024, 4, 15));
  });

  it('returns next year when from is 1 ms after the birthday (just after boundary)', () => {
    const birth = new Date(Date.UTC(1990, 4, 15));
    const from = new Date(Date.UTC(2024, 4, 15, 0, 0, 0, 1));
    const result = nextBirthday(birth, from);
    expect(result.getTime()).toBe(Date.UTC(2025, 4, 15));
  });

  it('uses from.getUTCFullYear() and rolls to year + 1 from a late-December birthday', () => {
    const birth = new Date(Date.UTC(1985, 11, 31));
    const from = new Date(Date.UTC(2023, 11, 31, 12, 0, 0, 0));
    const result = nextBirthday(birth, from);
    expect(result.getTime()).toBe(Date.UTC(2024, 11, 31));
  });

  it('keeps the current UTC year when the birthday is still ahead in that year', () => {
    const birth = new Date(Date.UTC(2000, 11, 31));
    const from = new Date(Date.UTC(2024, 0, 1));
    const result = nextBirthday(birth, from);
    expect(result.getTime()).toBe(Date.UTC(2024, 11, 31));
  });

  it('preserves the birth UTC month and date and ignores the birth year', () => {
    const birth = new Date(Date.UTC(1972, 6, 4));
    const from = new Date(Date.UTC(2024, 6, 4, 0, 0, 0, 1));
    const result = nextBirthday(birth, from);
    expect(result.getTime()).toBe(Date.UTC(2025, 6, 4));
  });
});
