import { describe, expect, it } from 'vitest';
import {
  envValueOrDefault,
  formatEnvLine,
  hasEnvKey,
  parseEnvLines,
} from '../../src/parsers/envLines';

describe('env line parsing (src/parsers/envLines.ts lines 1-33)', () => {
  it('parseEnvLines strips comments, quotes, and blank/malformed lines', () => {
    expect(parseEnvLines('# comment\nA=1\nB="hello world"\nC=2\n=D\n')).toEqual({
      A: '1',
      B: 'hello world',
      C: '2',
    });
    expect(parseEnvLines('')).toEqual({});
  });

  it('formatEnvLine quotes values with whitespace and leaves empty values bare', () => {
    expect(formatEnvLine('A', 'hello world')).toBe('A="hello world"');
    expect(formatEnvLine('A', '')).toBe('A=');
    expect(formatEnvLine('A', '1')).toBe('A=1');
  });

  it('envValueOrDefault falls back for missing or empty values and hasEnvKey checks presence', () => {
    expect(envValueOrDefault('A=1\nB=\n', 'B', 'fb')).toBe('fb');
    expect(envValueOrDefault('A=1\n', 'Z', 'fb')).toBe('fb');
    expect(envValueOrDefault('A=1\n', 'A', 'fb')).toBe('1');
    expect(hasEnvKey('A=1\nB=2\n', 'B')).toBe(true);
    expect(hasEnvKey('A=1\n', 'Z')).toBe(false);
  });
});
