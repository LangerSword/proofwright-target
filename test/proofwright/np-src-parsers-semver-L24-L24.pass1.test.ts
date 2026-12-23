import { describe, expect, it } from 'vitest';
import { satisfiesMinVersion } from '../../src/parsers/semver';

describe('satisfiesMinVersion (src/parsers/semver.ts line 24)', () => {
  it('returns true at the exact equality boundary', () => {
    expect(satisfiesMinVersion('1.2.3', '1.2.3')).toBe(true);
    expect(satisfiesMinVersion('0.0.0', '0.0.0')).toBe(true);
    expect(satisfiesMinVersion('v2.10.4', '2.10.4')).toBe(true);
  });

  it('returns false one patch below the minimum', () => {
    expect(satisfiesMinVersion('1.2.2', '1.2.3')).toBe(false);
    expect(satisfiesMinVersion('0.0.0', '0.0.1')).toBe(false);
  });

  it('returns true one patch above the minimum', () => {
    expect(satisfiesMinVersion('1.2.4', '1.2.3')).toBe(true);
    expect(satisfiesMinVersion('0.0.1', '0.0.0')).toBe(true);
  });

  it('compares minor one step below and above', () => {
    expect(satisfiesMinVersion('1.1.99', '1.2.0')).toBe(false);
    expect(satisfiesMinVersion('1.3.0', '1.2.99')).toBe(true);
  });

  it('compares major one step below and above', () => {
    expect(satisfiesMinVersion('1.99.99', '2.0.0')).toBe(false);
    expect(satisfiesMinVersion('3.0.0', '2.99.99')).toBe(true);
  });

  it('handles v-prefixed and whitespace-padded inputs at the boundary', () => {
    expect(satisfiesMinVersion(' v1.2.3 ', 'v1.2.3')).toBe(true);
    expect(satisfiesMinVersion(' v1.2.2 ', '1.2.3')).toBe(false);
    expect(satisfiesMinVersion('1.2.4', ' v1.2.3 ')).toBe(true);
  });

  it('throws invalid semver when either side cannot be parsed', () => {
    expect(() => satisfiesMinVersion('not-a-version', '1.2.3')).toThrow('invalid semver');
    expect(() => satisfiesMinVersion('1.2.3', '1.2')).toThrow('invalid semver');
  });
});
