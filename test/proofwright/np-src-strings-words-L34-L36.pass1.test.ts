import { describe, expect, it } from 'vitest';
import { exclaim } from '../../src/strings/words';

describe('exclaim (src/strings/words.ts lines 34-36)', () => {
  it('returns "!" when trimmed length is exactly 0', () => {
    expect(exclaim('')).toBe('!');
    expect(exclaim('   ')).toBe('!');
    expect(exclaim('\t\n  ')).toBe('!');
  });

  it('appends "!" when trimmed length is 1 (just above the zero boundary)', () => {
    expect(exclaim('a')).toBe('a!');
    expect(exclaim(' a ')).toBe('a!');
    expect(exclaim('\n!\t')).toBe('!!');
  });

  it('appends "!" when trimmed length is greater than 1', () => {
    expect(exclaim('ab')).toBe('ab!');
    expect(exclaim('hello')).toBe('hello!');
    expect(exclaim('  hello world  ')).toBe('hello world!');
  });

  it('keeps inner whitespace but strips only outer whitespace before appending "!"', () => {
    expect(exclaim('  two  words  ')).toBe('two  words!');
  });
});
