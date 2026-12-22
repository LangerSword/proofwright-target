import { describe, expect, it } from 'vitest';
import { bumpMinor } from '../../src/parsers/semver';

describe('bumpMinor (src/parsers/semver.ts lines 28-30)', () => {
  it('increments minor and resets patch to 0', () => {
    expect(bumpMinor('1.2.3')).toBe('1.3.0');
    expect(bumpMinor('0.0.0')).toBe('0.1.0');
    expect(bumpMinor('2.0.1')).toBe('2.1.0');
    expect(bumpMinor('10.7.9')).toBe('10.8.0');
  });

  it('does not carry into major when minor is 9', () => {
    expect(bumpMinor('1.9.9')).toBe('1.10.0');
    expect(bumpMinor('1.9.0')).toBe('1.10.0');
  });

  it('accepts v-prefixed and whitespace-padded input through parseSemver', () => {
    expect(bumpMinor('v1.2.3')).toBe('1.3.0');
    expect(bumpMinor('  v3.4.5  ')).toBe('3.5.0');
  });

  it('throws Error with exact message for invalid semver inputs', () => {
    for (const bad of ['', '1', '1.2', '1.2.x', 'v', 'a.b.c', '1.2.3.4']) {
      expect(() => bumpMinor(bad)).toThrow(new Error('invalid semver'));
    }
  });

  it('throws on boundary inputs adjacent to valid semver', () => {
    expect(() => bumpMinor('1.2.')).toThrow(new Error('invalid semver'));
    expect(() => bumpMinor('1..3')).toThrow(new Error('invalid semver'));
    expect(() => bumpMinor('-1.2.3')).toThrow(new Error('invalid semver'));
  });
});
