import { describe, expect, it } from 'vitest';
import { fromHex, toHex } from '../../src/encoding/hexEncoding';

describe('hexEncoding L8-L11', () => {
  it('encodes strings to exact lowercase hex', () => {
    expect(toHex('')).toBe('');
    expect(toHex('\u0000')).toBe('00');
    expect(toHex('\n')).toBe('0a');
    expect(toHex('\u000f')).toBe('0f');
    expect(toHex('A')).toBe('41');
    expect(toHex('\u00ff')).toBe('c3bf');
  });

  it('decodes empty hex to an empty string', () => {
    expect(fromHex('')).toBe('');
  });

  it('decodes even-length valid hex through the byte loop', () => {
    expect(fromHex('00')).toBe('\u0000');
    expect(fromHex('0a')).toBe('\n');
    expect(fromHex('0f')).toBe('\u000f');
    expect(fromHex('4142')).toBe('AB');
    expect(fromHex('0A0b')).toBe('\n\u000b');
  });

  it('accepts both uppercase and lowercase hex digits', () => {
    expect(fromHex('4A')).toBe('J');
    expect(fromHex('6a')).toBe('j');
    expect(fromHex('c3a9')).toBe('é');
  });

  it('decodes byte sequences that are not valid UTF-8 via replacement characters', () => {
    expect(fromHex('ff')).toBe('\ufffd');
    expect(fromHex('abcd')).toBe('\ufffd\ufffd');
  });

  it('returns null for odd-length input', () => {
    expect(fromHex('0')).toBeNull();
    expect(fromHex('abc')).toBeNull();
    expect(fromHex('000')).toBeNull();
  });

  it('returns null for non-hex characters of even length', () => {
    expect(fromHex('zz')).toBeNull();
    expect(fromHex('0g')).toBeNull();
    expect(fromHex('  ')).toBeNull();
    expect(fromHex('g0')).toBeNull();
  });
});
