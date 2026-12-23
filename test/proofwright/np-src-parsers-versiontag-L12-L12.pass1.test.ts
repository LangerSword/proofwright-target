import { describe, expect, it } from 'vitest';
import {
  parseVersionTag,
  isPrereleaseTag,
  tagChannel,
  compareVersionTags,
} from '../../src/parsers/versionTag';

describe('isPrereleaseTag (src/parsers/versionTag.ts line 12)', () => {
  it('returns false exactly on the stable channel boundary', () => {
    expect(isPrereleaseTag('1.0')).toBe(false);
    expect(isPrereleaseTag('v1.0-stable')).toBe(false);
    expect(isPrereleaseTag('2.3.4')).toBe(false);
  });

  it('returns true for any channel other than stable', () => {
    expect(isPrereleaseTag('1.0-alpha')).toBe(true);
    expect(isPrereleaseTag('1.0-beta')).toBe(true);
    expect(isPrereleaseTag('v1.2-beta.1')).toBe(true);
    expect(isPrereleaseTag('1.0-rc.1')).toBe(true);
    expect(isPrereleaseTag('1.0-stable2')).toBe(true);
  });

  it('lowercases the channel before comparing against stable', () => {
    expect(isPrereleaseTag('1.0-STABLE')).toBe(false);
    expect(isPrereleaseTag('1.0-Stable')).toBe(false);
    expect(isPrereleaseTag('1.0-BETA')).toBe(true);
  });

  it('returns false when the tag cannot be parsed', () => {
    expect(isPrereleaseTag('')).toBe(false);
    expect(isPrereleaseTag('nope')).toBe(false);
    expect(isPrereleaseTag('1')).toBe(false);
    expect(isPrereleaseTag('1.0-')).toBe(false);
  });

  it('keeps the companion API outputs exact', () => {
    expect(parseVersionTag('v1.2-beta.1')).toEqual({ major: 1, minor: 2, channel: 'beta.1' });
    expect(parseVersionTag('1.0')).toEqual({ major: 1, minor: 0, channel: 'stable' });
    expect(tagChannel('1.0')).toBe('stable');
    expect(tagChannel('1.0-BETA')).toBe('beta');
    expect(tagChannel('nope')).toBe('invalid');
    expect(compareVersionTags('1.0', '1.0-beta')).toBe(0);
    expect(() => compareVersionTags('1.0', 'nope')).toThrow(new Error('invalid version tag'));
  });
});
