import { describe, expect, it } from 'vitest';
import { parseEnvLines, envValueOrDefault } from '../src/parsers/envLines';
import { parseIni, iniSectionNames, iniValue } from '../src/parsers/iniSections';
import { parseKeyValue, keyValueCount, serializePair } from '../src/parsers/keyValue';
import { parseBoolString, boolLabel } from '../src/parsers/boolString';
import { parseIntList, summarizeInts, sumInts } from '../src/parsers/intList';
import { parseRangeSpec, rangeContainsValue, formatRangeSpec } from '../src/parsers/rangeSpec';
import { parseDimension, formatDimension, parseDimensionArea } from '../src/parsers/dimension';
import { parseVersionTag, isPrereleaseTag } from '../src/parsers/versionTag';
import { parsePathParts, pathBasename } from '../src/parsers/pathParts';
import { parseHexColor, formatRgbTriplet, hexColorBrightness } from '../src/parsers/colorCode';

describe('parsers extras', () => {
  it('parses env-style lines', () => {
    const env = parseEnvLines('FOO=bar\n# note\n\nQUOTED="a b"');
    expect(env).toEqual({ FOO: 'bar', QUOTED: 'a b' });
    expect(parseEnvLines('BROKEN')).toEqual({});
    expect(envValueOrDefault('FOO=bar', 'FOO', 'x')).toBe('bar');
    expect(envValueOrDefault('FOO=bar', 'MISSING', 'x')).toBe('x');
  });

  it('parses INI sections and values', () => {
    const ini = '[db]\nhost = local\n; note\n[app]\nport=8080';
    expect(parseIni(ini)).toEqual({ db: { host: 'local' }, app: { port: '8080' } });
    expect(iniSectionNames(ini)).toEqual(['db', 'app']);
    expect(iniValue(ini, 'db', 'host')).toBe('local');
    expect(iniValue(ini, 'db', 'missing')).toBeNull();
  });

  it('parses colon-delimited key-value pairs', () => {
    expect(parseKeyValue('Name: Ada; Role : Engineer')).toEqual({ name: 'Ada', role: 'Engineer' });
    expect(parseKeyValue(';')).toEqual({});
    expect(parseKeyValue('broken')).toEqual({});
    expect(keyValueCount('a:1;b:2')).toBe(2);
    expect(serializePair('Name', ' Ada ')).toBe('name: Ada');
  });

  it('parses textual booleans', () => {
    expect(parseBoolString('YES')).toBe(true);
    expect(parseBoolString('off')).toBe(false);
    expect(parseBoolString('maybe', true)).toBe(true);
    expect(parseBoolString('maybe')).toBe(false);
    expect(boolLabel(true)).toBe('yes');
    expect(boolLabel(false)).toBe('no');
  });

  it('parses and summarizes integer lists', () => {
    expect(parseIntList(' 1, 2, x, 4 ')).toEqual([1, 2, 4]);
    expect(parseIntList('')).toEqual([]);
    expect(summarizeInts([3, 1, 2])).toEqual({ min: 1, max: 3, sum: 6 });
    expect(summarizeInts([])).toBeNull();
    expect(sumInts([1, 2, 3])).toBe(6);
  });

  it('parses integer range specs', () => {
    expect(parseRangeSpec('3-5')).toEqual({ from: 3, to: 5 });
    expect(parseRangeSpec('7')).toEqual({ from: 7, to: 7 });
    expect(parseRangeSpec('5-2')).toBeNull();
    expect(parseRangeSpec('x')).toBeNull();
    expect(rangeContainsValue('3-5', 4)).toBe(true);
    expect(rangeContainsValue('3-5', 6)).toBe(false);
    expect(formatRangeSpec({ from: 7, to: 7 })).toBe('7');
    expect(formatRangeSpec({ from: 3, to: 5 })).toBe('3-5');
  });

  it('parses dimension strings', () => {
    expect(parseDimension('10x20')).toEqual({ width: 10, height: 20 });
    expect(parseDimension('3.5 X 2')).toEqual({ width: 3.5, height: 2 });
    expect(parseDimension('x')).toBeNull();
    expect(formatDimension({ width: 10, height: 20 })).toBe('10x20');
    expect(parseDimensionArea('4x5')).toBe(20);
  });

  it('parses version tags and release channels', () => {
    expect(parseVersionTag('v1.2-beta.1')).toEqual({ major: 1, minor: 2, channel: 'beta.1' });
    expect(parseVersionTag('1.0')).toEqual({ major: 1, minor: 0, channel: 'stable' });
    expect(parseVersionTag('nope')).toBeNull();
    expect(isPrereleaseTag('1.2-beta')).toBe(true);
    expect(isPrereleaseTag('1.0')).toBe(false);
  });

  it('splits paths into parts', () => {
    expect(parsePathParts('/a/b/c.txt')).toEqual(['a', 'b', 'c.txt']);
    expect(parsePathParts('./a//b')).toEqual(['a', 'b']);
    expect(pathBasename('/a/b/c.txt')).toBe('c.txt');
    expect(pathBasename('/')).toBe('');
  });

  it('parses hex colors and computes brightness', () => {
    expect(parseHexColor('#FF0000')).toEqual({ r: 255, g: 0, b: 0 });
    expect(parseHexColor('zz0000')).toBeNull();
    expect(formatRgbTriplet(1, 2, 3)).toBe('rgb(1, 2, 3)');
    expect(hexColorBrightness('#FFFFFF')).toBe(255);
  });
});
