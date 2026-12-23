import { describe, expect, it } from 'vitest';
import { formatEnvLine, parseEnvLines } from '../../src/parsers/envLines';

describe('formatEnvLine (src/parsers/envLines.ts lines 17-19)', () => {
  it('wraps values containing whitespace in double quotes (line 17)', () => {
    expect(formatEnvLine('FOO', 'a b')).toBe('FOO="a b"');
    expect(formatEnvLine('FOO', ' ')).toBe('FOO=" "');
    expect(formatEnvLine('FOO', 'a\tb')).toBe('FOO="a\tb"');
    expect(formatEnvLine('FOO', 'a\nb')).toBe('FOO="a\nb"');
    expect(formatEnvLine('FOO', ' leading')).toBe('FOO=" leading"');
    expect(formatEnvLine('FOO', 'trailing ')).toBe('FOO="trailing "');
  });

  it('takes the whitespace branch before the empty-value branch when value is whitespace', () => {
    expect(formatEnvLine('K', '   ')).toBe('K="   "');
    expect(formatEnvLine('', ' ')).toBe('=" "');
  });

  it('emits key= with no value when value is empty (line 18)', () => {
    expect(formatEnvLine('FOO', '')).toBe('FOO=');
    expect(formatEnvLine('', '')).toBe('=');
    expect(formatEnvLine('EMPTY_KEY', '')).toBe('EMPTY_KEY=');
  });

  it('emits key=value with no quotes for non-empty values without whitespace (line 19)', () => {
    expect(formatEnvLine('FOO', 'bar')).toBe('FOO=bar');
    expect(formatEnvLine('FOO', 'a=b')).toBe('FOO=a=b');
    expect(formatEnvLine('FOO', 'x')).toBe('FOO=x');
    expect(formatEnvLine('FOO', '"')).toBe('FOO="');
    expect(formatEnvLine('FOO', 'a"b')).toBe('FOO=a"b');
    expect(formatEnvLine('', 'bar')).toBe('=bar');
    expect(formatEnvLine('FOO', '0')).toBe('FOO=0');
  });

  it('distinguishes the empty boundary from one-character non-whitespace values', () => {
    expect(formatEnvLine('K', '')).toBe('K=');
    expect(formatEnvLine('K', 'a')).toBe('K=a');
    expect(formatEnvLine('K', 'ab')).toBe('K=ab');
  });

  it('round-trips formatted lines through parseEnvLines', () => {
    expect(parseEnvLines(formatEnvLine('FOO', 'bar'))).toEqual({ FOO: 'bar' });
    expect(parseEnvLines(formatEnvLine('FOO', ''))).toEqual({ FOO: '' });
    expect(parseEnvLines(formatEnvLine('FOO', 'a b'))).toEqual({ FOO: 'a b' });
    expect(parseEnvLines(formatEnvLine('MIX', 'a=b c'))).toEqual({ MIX: 'a=b c' });
  });
});
