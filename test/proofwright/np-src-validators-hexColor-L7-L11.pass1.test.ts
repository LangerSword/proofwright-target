import { describe, expect, it } from 'vitest';
import { normalizeHexColor } from '../../src/validators/hexColor';

describe('normalizeHexColor (src/validators/hexColor.ts lines 7-11)', () => {
  it('trims, removes one leading hash, and uppercases', () => {
    expect(normalizeHexColor('  #ff0080  ')).toBe('#FF0080');
    expect(normalizeHexColor('ff0080')).toBe('#FF0080');
    expect(normalizeHexColor('#ABCDEF')).toBe('#ABCDEF');
    expect(normalizeHexColor('\t#abcdef\n')).toBe('#ABCDEF');
  });

  it('removes only one hash and does not validate the length', () => {
    expect(normalizeHexColor('##ff0080')).toBe('##FF0080');
    expect(normalizeHexColor('abc')).toBe('#ABC'); // three digits, still normalized
    expect(normalizeHexColor('not a color')).toBe('#NOT A COLOR');
  });
});
