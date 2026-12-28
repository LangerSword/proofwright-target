import { describe, expect, it } from 'vitest';
import {
  boolLabel,
  boolStringKind,
  parseBoolString,
  toggleBoolString,
} from '../../src/parsers/boolString';

describe('bool strings (src/parsers/boolString.ts lines 1-24)', () => {
  it('parseBoolString accepts the documented tokens case-insensitively', () => {
    for (const token of ['true', '1', 'yes', 'on']) expect(parseBoolString(`  ${token} `)).toBe(true);
    for (const token of ['false', '0', 'no', 'off']) expect(parseBoolString(token)).toBe(false);
    expect(parseBoolString('TRUE')).toBe(true);
  });

  it('parseBoolString falls back for unknown input', () => {
    expect(parseBoolString('maybe')).toBe(false);
    expect(parseBoolString('maybe', true)).toBe(true);
    expect(parseBoolString('', true)).toBe(true);
  });

  it('toggleBoolString flips any parsed value and boolLabel maps to yes/no', () => {
    expect(toggleBoolString('true')).toBe('false');
    expect(toggleBoolString('off')).toBe('true'); // off parses false, so it toggles to true
    expect(toggleBoolString('maybe')).toBe('true'); // fallback false
    expect(boolLabel(true)).toBe('yes');
    expect(boolLabel(false)).toBe('no');
  });

  it('boolStringKind classifies numeric/word/switch/boolean/unknown', () => {
    expect(boolStringKind('1')).toBe('numeric');
    expect(boolStringKind('0')).toBe('numeric');
    expect(boolStringKind('yes')).toBe('word');
    expect(boolStringKind('no')).toBe('word');
    expect(boolStringKind('on')).toBe('switch');
    expect(boolStringKind('off')).toBe('switch');
    expect(boolStringKind('true')).toBe('boolean');
    expect(boolStringKind('false')).toBe('boolean');
    expect(boolStringKind('maybe')).toBe('unknown');
  });
});
