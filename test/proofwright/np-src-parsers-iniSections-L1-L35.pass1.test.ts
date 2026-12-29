import { describe, expect, it } from 'vitest';
import { iniSectionNames, iniValue, parseIni, serializeIni } from '../../src/parsers/iniSections';

describe('INI parsing (src/parsers/iniSections.ts lines 1-35)', () => {
  it('parseIni handles sections, defaults, comments, and malformed lines', () => {
    expect(parseIni('; comment\n[a]\nx = 1\n[b]\ny=2\n')).toEqual({
      a: { x: '1' },
      b: { y: '2' },
    });
    expect(parseIni('x=1')).toEqual({ default: { x: '1' } });
    expect(parseIni('=nope\nbroken\n')).toEqual({}); // no section or key was ever created
    expect(parseIni('')).toEqual({});
  });

  it('iniSectionNames and iniValue answer the parsed document', () => {
    expect(iniSectionNames('[a]\nx=1\n[b]\ny=2')).toEqual(['a', 'b']);
    expect(iniSectionNames('x=1')).toEqual(['default']);
    expect(iniValue('[a]\nx=1\n', 'a', 'x')).toBe('1');
    expect(iniValue('[a]\nx=1\n', 'b', 'x')).toBeNull();
    expect(iniValue('[a]\nx=1\n', 'a', 'missing')).toBeNull();
  });

  it('serializeIni writes key = value lines and an empty string for no entries', () => {
    expect(serializeIni([])).toBe('');
    expect(serializeIni([['x', '1'], ['y', '2']])).toBe('x = 1\ny = 2');
  });
});
