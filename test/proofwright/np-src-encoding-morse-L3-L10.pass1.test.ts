import { describe, expect, it } from 'vitest';
import { toMorse } from '../../src/encoding/morse';

describe('toMorse (src/encoding/morse.ts lines 3-10)', () => {
  it('maps letters and lower-cases the input first', () => {
    expect(toMorse('sos')).toBe('... --- ...');
    expect(toMorse('SOS')).toBe('... --- ...');
    expect(toMorse('hello')).toBe('.... . .-.. .-.. ---');
  });

  it('renders a space between words as a slash', () => {
    expect(toMorse('a b')).toBe('.- / -...');
    expect(toMorse('a  b')).toBe('.- / / -...'); // each space becomes its own slash
  });

  it('drops unknown characters instead of emitting a code', () => {
    expect(toMorse('a1b')).toBe('.- -...');
    expect(toMorse('123')).toBe('');
    expect(toMorse('...')).toBe('');
  });

  it('handles the empty string and a single character', () => {
    expect(toMorse('')).toBe('');
    expect(toMorse('e')).toBe('.');
    expect(toMorse(' ')).toBe('/');
  });
});