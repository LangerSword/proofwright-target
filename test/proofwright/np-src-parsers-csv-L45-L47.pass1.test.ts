import { describe, expect, it } from 'vitest';
import { csvRowCount, parseCsv, parseCsvLine, toCsv } from '../../src/parsers/csv';

describe('csvRowCount (src/parsers/csv.ts lines 45-47)', () => {
  it('returns 0 for an empty string (row count boundary n-1 = 0)', () => {
    expect(csvRowCount('')).toBe(0);
  });

  it('returns 0 for whitespace-only and newline-only input', () => {
    expect(csvRowCount('   ')).toBe(0);
    expect(csvRowCount('\n')).toBe(0);
    expect(csvRowCount('\r\n \t \r\n')).toBe(0);
  });

  it('returns 1 for a single row without a trailing newline (boundary n = 1)', () => {
    expect(csvRowCount('a,b,c')).toBe(1);
  });

  it('returns 1 for a single row with a trailing newline', () => {
    expect(csvRowCount('a,b,c\n')).toBe(1);
  });

  it('returns 1 for a single-field row and for a row with empty fields', () => {
    expect(csvRowCount('only')).toBe(1);
    expect(csvRowCount('a,')).toBe(1);
    expect(csvRowCount(',')).toBe(1);
  });

  it('returns 2 for two rows with and without CRLF line endings (boundary n+1 = 2)', () => {
    expect(csvRowCount('a,b\nc,d')).toBe(2);
    expect(csvRowCount('a,b\r\nc,d\r\n')).toBe(2);
  });

  it('counts 3 rows and skips blank interior lines', () => {
    expect(csvRowCount('a\nb\nc')).toBe(3);
    expect(csvRowCount('a\n\nb\n   \nc\n')).toBe(3);
  });

  it('counts a row whose quoted field contains a delimiter and an escaped quote', () => {
    expect(csvRowCount('"a,b","say ""hi"""')).toBe(1);
    expect(csvRowCount('"a,b","say ""hi"""\nplain,row')).toBe(2);
  });

  it('agrees with parseCsv length on degenerate and ordinary inputs', () => {
    const inputs = ['', '   ', 'a', 'a\n', 'a,b\nc,d', 'a\n\nb\n', 'x\r\ny\r\n\r\nz'];
    for (const text of inputs) {
      expect(csvRowCount(text)).toBe(parseCsv(text).length);
    }
  });

  it('round-trips through toCsv and counts the resulting rows', () => {
    const rows = [
      ['a', 'b,c'],
      ['say "hi"', ''],
    ];
    const serialized = toCsv(rows);
    expect(serialized).toBe('a,"b,c"\n"say ""hi""",');
    expect(csvRowCount(serialized)).toBe(2);
    expect(parseCsvLine(serialized.split('\n')[0])).toEqual(['a', 'b,c']);
  });
});
