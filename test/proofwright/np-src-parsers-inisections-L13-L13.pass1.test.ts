import { describe, expect, it } from 'vitest';
import { parseIni } from '../../src/parsers/iniSections';

describe('parseIni (src/parsers/iniSections.ts line 13: eq <= 0 skip)', () => {
  it('skips a line with no equals sign at all (eq === -1)', () => {
    expect(parseIni('noequals')).toEqual({});
    expect(parseIni('plain text line')).toEqual({});
  });

  it('skips a line whose first non-space character is "=" (eq === 0)', () => {
    expect(parseIni('= value')).toEqual({});
    expect(parseIni('=value')).toEqual({});
    expect(parseIni('   = v')).toEqual({});
  });

  it('detects the eq <= 0 boundary: eq === 1 is parsed, eq === 0 is skipped', () => {
    expect(parseIni('a=1')).toEqual({ default: { a: '1' } });
    expect(parseIni('=1')).toEqual({});
  });

  it('skips lines with eq <= 0 inside a named section without creating or corrupting keys', () => {
    expect(parseIni('[sec]\n=bad\nnokeyword\nk=v')).toEqual({ sec: { k: 'v' } });
  });

  it('skips eq <= 0 lines after valid key/value lines, keeping earlier entries intact', () => {
    expect(parseIni('a=1\n=orphan\nb=2')).toEqual({ default: { a: '1', b: '2' } });
  });

  it('still parses a key whose value is empty (eq > 0 with trailing equals)', () => {
    expect(parseIni('k=')).toEqual({ default: { k: '' } });
    expect(parseIni('k==v')).toEqual({ default: { k: '=v' } });
  });
});
