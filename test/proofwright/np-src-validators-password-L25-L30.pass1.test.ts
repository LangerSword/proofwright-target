import { describe, expect, it } from 'vitest';
import { passwordIssues } from '../../src/validators/password';

describe('passwordIssues (src/validators/password.ts lines 25-30)', () => {
  it('reports all three issues for an empty password', () => {
    expect(passwordIssues('')).toEqual(['too short', 'no uppercase', 'no digit']);
  });

  it('flags length 7 as too short (one below the 8 boundary)', () => {
    expect(passwordIssues('abcdefg')).toEqual(['too short', 'no uppercase', 'no digit']);
  });

  it('accepts length 8 when uppercase and digit are present (exact boundary)', () => {
    expect(passwordIssues('Abcdefg1')).toEqual([]);
  });

  it('reports only missing uppercase when only uppercase is absent', () => {
    expect(passwordIssues('abcdefg1')).toEqual(['no uppercase']);
  });

  it('reports only missing digit when only digit is absent', () => {
    expect(passwordIssues('Abcdefgh')).toEqual(['no digit']);
  });

  it('reports both missing uppercase and missing digit', () => {
    expect(passwordIssues('abcdefgh')).toEqual(['no uppercase', 'no digit']);
  });

  it('accepts length 63 (one below the 64 boundary)', () => {
    expect(passwordIssues('A' + 'a'.repeat(61) + '1')).toEqual([]);
  });

  it('accepts length 64 (at the boundary, not > 64)', () => {
    expect(passwordIssues('A' + 'a'.repeat(62) + '1')).toEqual([]);
  });

  it('flags length 65 as too long (one above the 64 boundary)', () => {
    expect(passwordIssues('A' + 'a'.repeat(63) + '1')).toEqual(['too long']);
  });

  it('preserves issue order when too long combines with other issues', () => {
    expect(passwordIssues('a'.repeat(65))).toEqual([
      'no uppercase',
      'no digit',
      'too long',
    ]);
  });
});
