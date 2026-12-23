import { describe, expect, it } from 'vitest';
import { isAbsolutePath } from '../../src/parsers/pathParts';

describe('isAbsolutePath (src/parsers/pathParts.ts line 18)', () => {
  it('returns true for a leading forward slash (left operand alone)', () => {
    expect(isAbsolutePath('/')).toBe(true);
    expect(isAbsolutePath('/foo')).toBe(true);
    expect(isAbsolutePath('/foo/bar')).toBe(true);
    expect(isAbsolutePath('//server/share')).toBe(true);
  });

  it('returns true for a drive letter with backslash separator (right operand alone)', () => {
    expect(isAbsolutePath('C:\\')).toBe(true);
    expect(isAbsolutePath('C:\\Users\\me')).toBe(true);
    expect(isAbsolutePath('Z:\\dir')).toBe(true);
  });

  it('returns true for a drive letter with forward slash separator', () => {
    expect(isAbsolutePath('C:/')).toBe(true);
    expect(isAbsolutePath('C:/Users/me')).toBe(true);
    expect(isAbsolutePath('z:/dir')).toBe(true);
  });

  it('accepts both uppercase and lowercase drive letters', () => {
    expect(isAbsolutePath('A:/x')).toBe(true);
    expect(isAbsolutePath('a:/x')).toBe(true);
    expect(isAbsolutePath('M:\\x')).toBe(true);
    expect(isAbsolutePath('m:\\x')).toBe(true);
  });

  it('returns false for relative paths and plain names', () => {
    expect(isAbsolutePath('')).toBe(false);
    expect(isAbsolutePath('foo')).toBe(false);
    expect(isAbsolutePath('foo/bar')).toBe(false);
    expect(isAbsolutePath('foo\\bar')).toBe(false);
    expect(isAbsolutePath('./foo')).toBe(false);
    expect(isAbsolutePath('../foo')).toBe(false);
    expect(isAbsolutePath('\\foo')).toBe(false);
  });

  it('requires an actual separator immediately after the drive colon', () => {
    expect(isAbsolutePath('C:')).toBe(false);
    expect(isAbsolutePath('C:x')).toBe(false);
    expect(isAbsolutePath('C:-x')).toBe(false);
    expect(isAbsolutePath('C: foo')).toBe(false);
  });

  it('requires the drive letter and colon to be anchored at the start', () => {
    expect(isAbsolutePath('xC:/y')).toBe(false);
    expect(isAbsolutePath('xC:\\y')).toBe(false);
    expect(isAbsolutePath('CC:/y')).toBe(false);
    expect(isAbsolutePath('1:/y')).toBe(false);
    expect(isAbsolutePath('C/y')).toBe(false);
    expect(isAbsolutePath('C\\y')).toBe(false);
    expect(isAbsolutePath('C')).toBe(false);
  });
});
