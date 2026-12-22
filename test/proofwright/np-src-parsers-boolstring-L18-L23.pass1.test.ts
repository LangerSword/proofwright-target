import { describe, expect, it } from 'vitest';
import { boolStringKind } from '../../src/parsers/boolString';

describe('boolStringKind (src/parsers/boolString.ts lines 18-23)', () => {
  it('normalizes case and surrounding whitespace before classifying', () => {
    expect(boolStringKind(' 1 ')).toBe('numeric');
    expect(boolStringKind('\tNO\n')).toBe('word');
    expect(boolStringKind(' On ')).toBe('switch');
    expect(boolStringKind('  FALSE  ')).toBe('boolean');
  });

  it('returns numeric when only the first numeric comparison is true', () => {
    expect(boolStringKind('1')).toBe('numeric');
  });

  it('returns numeric when only the second numeric comparison is true', () => {
    expect(boolStringKind('0')).toBe('numeric');
  });

  it('returns word when only the first word comparison is true', () => {
    expect(boolStringKind('yes')).toBe('word');
  });

  it('returns word when only the second word comparison is true', () => {
    expect(boolStringKind('no')).toBe('word');
  });

  it('returns switch when only the first switch comparison is true', () => {
    expect(boolStringKind('on')).toBe('switch');
  });

  it('returns switch when only the second switch comparison is true', () => {
    expect(boolStringKind('off')).toBe('switch');
  });

  it('returns boolean when only the first boolean comparison is true', () => {
    expect(boolStringKind('true')).toBe('boolean');
  });

  it('returns boolean when only the second boolean comparison is true', () => {
    expect(boolStringKind('false')).toBe('boolean');
  });

  it('falls through every conditional chain to unknown', () => {
    expect(boolStringKind('maybe')).toBe('unknown');
    expect(boolStringKind('')).toBe('unknown');
    expect(boolStringKind('  ')).toBe('unknown');
    expect(boolStringKind('10')).toBe('unknown');
    expect(boolStringKind('yess')).toBe('unknown');
  });
});
