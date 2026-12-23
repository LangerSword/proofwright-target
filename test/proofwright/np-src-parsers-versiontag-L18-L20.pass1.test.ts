import { describe, expect, it } from 'vitest';
import { tagChannel } from '../../src/parsers/versionTag';

describe('tagChannel (src/parsers/versionTag.ts lines 18-20)', () => {
  it('returns "invalid" when parseVersionTag returns null (line 18)', () => {
    expect(tagChannel('')).toBe('invalid');
    expect(tagChannel('v1')).toBe('invalid');
    expect(tagChannel('1.2.3')).toBe('invalid');
    expect(tagChannel('v1.2.3-beta+build')).toBe('invalid');
    expect(tagChannel('not-a-tag')).toBe('invalid');
    expect(tagChannel('v1.2-')).toBe('invalid');
  });

  it('returns "stable" for valid major.minor tags without a prerelease suffix', () => {
    expect(tagChannel('v1.2')).toBe('stable');
    expect(tagChannel('1.2')).toBe('stable');
    expect(tagChannel('  v1.2  ')).toBe('stable');
  });

  it('returns the lowercased channel when a prerelease suffix is present', () => {
    expect(tagChannel('v1.2-beta')).toBe('beta');
    expect(tagChannel('v1.2-BETA')).toBe('beta');
    expect(tagChannel('v1.2-RC.1')).toBe('rc.1');
    expect(tagChannel('0.0-alpha')).toBe('alpha');
  });

  it('returns "invalid" for malformed suffixes', () => {
    expect(tagChannel('v1.2-beta_1')).toBe('invalid');
    expect(tagChannel('v1.2-')).toBe('invalid');
  });
});
