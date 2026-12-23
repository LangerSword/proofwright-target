import { describe, expect, it } from 'vitest';
import { emailDomain } from '../../src/validators/email';

describe('emailDomain (src/validators/email.ts lines 15-17)', () => {
  it('returns null when there is no @ (lastIndexOf === -1)', () => {
    expect(emailDomain('example.com')).toBeNull();
    expect(emailDomain('not-an-email')).toBeNull();
    expect(emailDomain('')).toBeNull();
    expect(emailDomain('abc')).toBeNull();
  });

  it('returns null when the first character is @ (at === 0)', () => {
    expect(emailDomain('@example.com')).toBeNull();
    expect(emailDomain('@')).toBeNull();
  });

  it('returns null when the last character is @ (at === length - 1)', () => {
    expect(emailDomain('user@')).toBeNull();
    expect(emailDomain('a@')).toBeNull();
    expect(emailDomain('@@')).toBeNull();
    expect(emailDomain('a@b@')).toBeNull();
  });

  it('returns the domain after the @ (at === 1, minimal valid case)', () => {
    expect(emailDomain('a@b')).toBe('b');
    expect(emailDomain('a@bc')).toBe('bc');
  });

  it('returns the substring after the @ and lowercases it', () => {
    expect(emailDomain('dev@example.com')).toBe('example.com');
    expect(emailDomain('Dev@Example.COM')).toBe('example.com');
    expect(emailDomain('user@SUB.DOMAIN.ORG')).toBe('sub.domain.org');
  });

  it('splits at the last @ when multiple @ are present', () => {
    expect(emailDomain('a@b@Example.com')).toBe('example.com');
    expect(emailDomain('@@x.com')).toBe('x.com');
    expect(emailDomain('a@b@c')).toBe('c');
  });

  it('handles a domain that is a single character at boundary length 3', () => {
    expect(emailDomain('x@y')).toBe('y');
  });
});
