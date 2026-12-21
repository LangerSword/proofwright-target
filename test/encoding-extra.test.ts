import { describe, expect, it } from 'vitest';
import { rot13, caesarShift } from '../src/encoding/rot13';
import { toHex, isHexString } from '../src/encoding/hexEncoding';
import { toBase64, fromBase64 } from '../src/encoding/base64Encoding';
import { escapeHtml, unescapeHtml } from '../src/encoding/htmlEntities';
import { runLengthEncode, compressionRatio } from '../src/encoding/runLength';
import { toBinaryString, fromBinaryString, bitCount } from '../src/encoding/binaryString';
import { toMorse, isMorseCode } from '../src/encoding/morse';
import { toLeet, fromLeet } from '../src/encoding/leetspeak';
import { escapeNonAscii, unescapeUnicode } from '../src/encoding/unicodeEscape';
import { sumChecksum, isChecksumMatch } from '../src/encoding/checksum';

describe('encoding extras', () => {
  it('shifts letters with rot13 and caesar', () => {
    expect(rot13('Hello')).toBe('Uryyb');
    expect(caesarShift('abc', 1)).toBe('bcd');
    expect(caesarShift('xyz', -1)).toBe('wxy');
  });

  it('encodes text as hex', () => {
    expect(toHex('Hi')).toBe('4869');
    expect(toHex('')).toBe('');
    expect(isHexString('4869')).toBe(true);
    expect(isHexString('486')).toBe(false);
    expect(isHexString('zz')).toBe(false);
  });

  it('encodes and decodes base64 text', () => {
    expect(toBase64('hi')).toBe('aGk=');
    expect(fromBase64('aGk=')).toBe('hi');
    expect(fromBase64('')).toBe('');
    expect(fromBase64('bad!')).toBeNull();
  });

  it('escapes and unescapes HTML entities', () => {
    expect(escapeHtml('<a href="x">&\'')).toBe('&lt;a href=&quot;x&quot;&gt;&amp;&#39;');
    expect(unescapeHtml('&lt;b&gt;&amp;')).toBe('<b>&');
    expect(unescapeHtml('&quot;x&quot;')).toBe('"x"');
  });

  it('encodes runs of repeated characters', () => {
    expect(runLengthEncode('aaabbc')).toBe('a3b2c1');
    expect(runLengthEncode('')).toBe('');
    expect(compressionRatio('aaaaaaaaaa')).toBe(0.3);
    expect(compressionRatio('')).toBe(1);
  });

  it('converts text to binary strings', () => {
    expect(toBinaryString('A')).toBe('01000001');
    expect(fromBinaryString('01000001 01000010')).toBe('AB');
    expect(fromBinaryString('')).toBe('');
    expect(bitCount(7)).toBe(3);
    expect(bitCount(0)).toBe(0);
    expect(bitCount(-5)).toBe(2);
  });

  it('converts text to Morse code', () => {
    expect(toMorse('SOS')).toBe('... --- ...');
    expect(toMorse('HI')).toBe('.... ..');
    expect(toMorse('a b')).toBe('.- / -...');
    expect(isMorseCode('... ---')).toBe(true);
    expect(isMorseCode('abc')).toBe(false);
  });

  it('maps text to and from leetspeak', () => {
    expect(toLeet('Hello')).toBe('h3ll0');
    expect(fromLeet('h3ll0')).toBe('hello');
    expect(fromLeet('4l3rt')).toBe('alert');
  });

  it('escapes non-ASCII characters as unicode', () => {
    expect(escapeNonAscii('café')).toBe('caf\\u00e9');
    expect(escapeNonAscii('plain')).toBe('plain');
    expect(unescapeUnicode('caf\\u00e9')).toBe('café');
    expect(unescapeUnicode('a\\u0041b')).toBe('aAb');
  });

  it('computes weighted text checksums', () => {
    expect(sumChecksum('abc')).toBe(8);
    expect(sumChecksum('')).toBe(0);
    expect(isChecksumMatch('abc', 8)).toBe(true);
    expect(isChecksumMatch('abc', 105)).toBe(true);
    expect(isChecksumMatch('abc', 9)).toBe(false);
  });
});
