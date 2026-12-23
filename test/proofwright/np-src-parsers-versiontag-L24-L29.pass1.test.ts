import { describe, expect, it } from 'vitest';
import { compareVersionTags } from '../../src/parsers/versionTag';

describe('compareVersionTags', () => {
  it('returns 0 when major and minor are equal, ignoring channel', () => {
    expect(compareVersionTags('1.2', '1.2')).toBe(0);
    expect(compareVersionTags('v1.2-beta.1', '1.2')).toBe(0);
    expect(compareVersionTags('2.0-rc.1', 'v2.0-stable')).toBe(0);
  });

  it('orders by major numerically in both directions', () => {
    expect(compareVersionTags('1.9', '2.0')).toBe(-1);
    expect(compareVersionTags('2.0', '1.9')).toBe(1);
    expect(compareVersionTags('v10.0', 'v2.0')).toBe(1);
    expect(compareVersionTags('v2.0', 'v10.0')).toBe(-1);
  });

  it('orders by minor numerically when majors are equal', () => {
    expect(compareVersionTags('1.2', '1.10')).toBe(-1);
    expect(compareVersionTags('1.10', '1.2')).toBe(1);
    expect(compareVersionTags('1.0-beta', '1.1-alpha')).toBe(-1);
    expect(compareVersionTags('1.1-alpha', '1.0-beta')).toBe(1);
  });

  it('normalizes whitespace and leading zeros before comparing', () => {
    expect(compareVersionTags('  v1.02  ', '1.2')).toBe(0);
    expect(compareVersionTags('01.2', '1.2')).toBe(0);
  });

  it('throws on an invalid left tag even when the right tag is valid', () => {
    expect(() => compareVersionTags('nope', '1.0')).toThrow(new Error('invalid version tag'));
  });

  it('throws on an invalid right tag even when the left tag is valid', () => {
    expect(() => compareVersionTags('1.0', 'nope')).toThrow(new Error('invalid version tag'));
  });

  it('throws when both tags are invalid', () => {
    expect(() => compareVersionTags('x', 'y')).toThrow(new Error('invalid version tag'));
    expect(() => compareVersionTags('', '')).toThrow(new Error('invalid version tag'));
  });
});
