import { describe, expect, it } from 'vitest';
import { isHiddenPath } from '../../src/formatters/filePathLabel';

describe('isHiddenPath line 27', () => {
  it('returns false when baseName starts with a dot but path.length is exactly 1', () => {
    expect(isHiddenPath('.')).toBe(false);
  });

  it('returns true when baseName starts with a dot and path.length is 2', () => {
    expect(isHiddenPath('..')).toBe(true);
    expect(isHiddenPath('.a')).toBe(true);
  });

  it('returns false when path.length > 1 but baseName does not start with a dot', () => {
    expect(isHiddenPath('ab')).toBe(false);
    expect(isHiddenPath('a/visible')).toBe(false);
    expect(isHiddenPath('a/.visible')).toBe(true);
  });

  it('returns true for hidden files inside directories', () => {
    expect(isHiddenPath('.gitignore')).toBe(true);
    expect(isHiddenPath('dir/.env')).toBe(true);
    expect(isHiddenPath('dir\\sub\\.secret')).toBe(true);
  });

  it('returns false for empty and single-character non-dot paths', () => {
    expect(isHiddenPath('')).toBe(false);
    expect(isHiddenPath('a')).toBe(false);
  });
});
