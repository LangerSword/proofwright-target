import { describe, expect, it } from 'vitest';
import { maskName } from '../../src/strings/mask';

describe('maskName length branch (mask.ts L27-L28)', () => {
  it('returns short names unchanged when length <= 1', () => {
    expect(maskName('')).toBe('');
    expect(maskName('A')).toBe('A');
  });

  it('masks names longer than one character', () => {
    expect(maskName('Al')).toBe('A*');
    expect(maskName('Alice')).toBe('A****');
  });

  it('handles the exact boundary length of 1', () => {
    expect(maskName('Z')).toBe('Z');
    expect(maskName('Za')).toBe('Z*');
  });
});
