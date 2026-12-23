import { describe, expect, it } from 'vitest';
import { serializeIni } from '../../src/parsers/iniSections';

describe('serializeIni (src/parsers/iniSections.ts lines 34-35)', () => {
  it('returns empty string when entries is empty (length === 0 branch)', () => {
    expect(serializeIni([])).toBe('');
  });

  it('serializes a single entry as "key = value" (non-empty branch)', () => {
    expect(serializeIni([['host', 'localhost']])).toBe('host = localhost');
  });

  it('joins multiple entries with newline in input order without sorting or deduplicating', () => {
    const entries: Array<[string, string]> = [
      ['port', '8080'],
      ['host', 'localhost'],
      ['port', '9090'],
    ];
    expect(serializeIni(entries)).toBe('port = 8080\nhost = localhost\nport = 9090');
  });

  it('preserves exact key and value text including spaces, punctuation and empty strings', () => {
    expect(
      serializeIni([
        [' spaced key ', ' value '],
        ['empty', ''],
        ['symbols', 'a=b;c#d'],
      ]),
    ).toBe(' spaced key  =  value \nempty = \nsymbols = a=b;c#d');
  });

  it('serializes two entries with exactly one newline separator and no trailing newline', () => {
    const out = serializeIni([
      ['a', '1'],
      ['b', '2'],
    ]);
    expect(out).toBe('a = 1\nb = 2');
    expect(out.endsWith('\n')).toBe(false);
  });
});
