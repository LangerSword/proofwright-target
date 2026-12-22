import { describe, expect, it } from 'vitest';
import { getKeyValue } from '../../src/parsers/keyValue';

describe('getKeyValue (src/parsers/keyValue.ts lines 18-21)', () => {
  it('returns the parsed value when the key exists (line 21, value !== undefined)', () => {
    expect(getKeyValue('Name: Ada; Role: Engineer', 'name')).toBe('Ada');
    expect(getKeyValue('Name: Ada; Role: Engineer', 'role')).toBe('Engineer');
    // key lookup is lower-cased before indexing parsed
    expect(getKeyValue('Name: Ada', 'NAME')).toBe('Ada');
    expect(getKeyValue('Name: Ada', 'nAmE')).toBe('Ada');
    // fallback is ignored when the key is present
    expect(getKeyValue('Name: Ada', 'name', 'fallback')).toBe('Ada');
    // present key with empty value returns '' (not undefined -> not fallback/null)
    expect(getKeyValue('empty:', 'empty')).toBe('');
    expect(getKeyValue('empty:', 'empty', 'fallback')).toBe('');
  });

  it('returns the non-empty fallback when the key is missing (line 20, fallback.length > 0)', () => {
    // length exactly 1: smallest non-empty fallback
    expect(getKeyValue('Name: Ada', 'missing', 'x')).toBe('x');
    expect(getKeyValue('Name: Ada', 'missing', 'fallback')).toBe('fallback');
    expect(getKeyValue('', 'missing', 'fb')).toBe('fb');
    // missing key, fallback with surrounding whitespace preserved as-is
    expect(getKeyValue('Name: Ada', 'missing', '  ')).toBe('  ');
  });

  it('returns null when the key is missing and fallback is empty (line 20, fallback.length === 0)', () => {
    // default fallback = ''
    expect(getKeyValue('Name: Ada', 'missing')).toBeNull();
    // explicit empty fallback
    expect(getKeyValue('Name: Ada', 'missing', '')).toBeNull();
    // empty text + empty fallback
    expect(getKeyValue('', 'missing', '')).toBeNull();
    // unparsable pairs produce no entry
    expect(getKeyValue('broken', 'broken')).toBeNull();
    // key with empty value is NOT the undefined path
    expect(getKeyValue('empty:', 'empty', '')).toBe('');
  });

  it('table of [text, key, fallback?, expected] cases', () => {
    const cases: Array<[string, string, string | undefined, string | null]> = [
      ['Name: Ada; Role: Engineer', 'name', undefined, 'Ada'],
      ['Name: Ada; Role: Engineer', 'role', undefined, 'Engineer'],
      ['Name: Ada', 'missing', undefined, null],
      ['Name: Ada', 'missing', '', null],
      ['Name: Ada', 'missing', 'x', 'x'],
      ['Name: Ada', 'missing', 'fallback', 'fallback'],
      ['key: value', 'KEY', undefined, 'value'],
      ['key :  spaced value ', 'key', undefined, 'spaced value'],
      ['key:', 'key', undefined, ''],
      ['key:', 'key', 'fallback', ''],
      [': noname', 'noname', undefined, null],
    ];
    for (const [text, key, fallback, expected] of cases) {
      expect(getKeyValue(text, key, fallback)).toBe(expected);
    }
  });
});
