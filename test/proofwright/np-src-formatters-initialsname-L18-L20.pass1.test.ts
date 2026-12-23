import { describe, expect, it } from 'vitest';
import { nameGreeting } from '../../src/formatters/initialsName';

describe('nameGreeting (src/formatters/initialsName.ts lines 18-20)', () => {
  it('returns Hello for the empty-string boundary', () => {
    expect(nameGreeting('')).toBe('Hello');
  });

  it('returns Hello one character past the empty boundary when the input is whitespace only', () => {
    expect(nameGreeting(' ')).toBe('Hello');
    expect(nameGreeting('   \t  ')).toBe('Hello');
  });

  it('returns the exact greeting for a single-token name just past the empty boundary', () => {
    expect(nameGreeting('A')).toBe('Hello, A');
  });

  it('returns the greeting with parts[0] as-is (no case transformation) and trims surrounding whitespace', () => {
    expect(nameGreeting('  alice  ')).toBe('Hello, alice');
    expect(nameGreeting('Bob Smith')).toBe('Hello, Bob');
    expect(nameGreeting('\tCarol\tJones\t')).toBe('Hello, Carol');
  });
});
