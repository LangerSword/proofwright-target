import { describe, expect, it } from 'vitest';
import { maskName } from '../../src/strings/mask';

describe('maskName (src/strings/mask.ts lines 27-28)', () => {
  it('returns the input unchanged when length is <= 1', () => {
    expect(maskName('')).toBe('');
    expect(maskName('A')).toBe('A');
    expect(maskName('*')).toBe('*');
  });

  it('keeps the first character and masks every remaining character with *', () => {
    expect(maskName('Al')).toBe('A*');
    expect(maskName('Ada')).toBe('A**');
    expect(maskName('Grace')).toBe('G****');
    expect(maskName('Jean Luc')).toBe('J*******');
  });

  it('preserves the exact first character including whitespace or digits', () => {
    expect(maskName('1abc')).toBe('1***');
    expect(maskName(' x')).toBe(' *');
  });

  it('handles the length boundary at 1 vs 2', () => {
    expect(maskName('Z')).toBe('Z');
    expect(maskName('Zz')).toBe('Z*');
  });
});
