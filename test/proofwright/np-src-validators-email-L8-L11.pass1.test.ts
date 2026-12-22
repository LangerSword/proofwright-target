import { describe, expect, it } from 'vitest';
import { normalizeEmail } from '../../src/validators/email';

describe('normalizeEmail (src/validators/email.ts lines 8-11)', () => {
  describe('line 8: trim, lowercase, and split on @', () => {
    it('trims surrounding whitespace and lowercases local and domain', () => {
      expect(normalizeEmail('  User@Example.COM  ')).toBe('user@example.com');
    });

    it('trims but preserves internal whitespace inside the local part', () => {
      expect(normalizeEmail(' user @example.com ')).toBe('user @example.com');
    });

    it('splits on the first @ and ignores any later segments', () => {
      expect(normalizeEmail('user@example.com@extra')).toBe('user@example.com');
    });

    it('lowercases an all-uppercase address with no trimming needed', () => {
      expect(normalizeEmail('ADMIN@MAILINATOR.COM')).toBe('admin@mailinator.com');
    });

    it('handles a string with no @ at all (split returns one element)', () => {
      expect(normalizeEmail('no-at-sign')).toBe('');
    });

    it('handles the empty string', () => {
      expect(normalizeEmail('')).toBe('');
    });

    it('handles a whitespace-only string (trim yields empty)', () => {
      expect(normalizeEmail('   ')).toBe('');
    });
  });

  describe('line 9: local === undefined || domain === undefined short-circuit', () => {
    it('returns empty string when domain is undefined (no @)', () => {
      expect(normalizeEmail('plain')).toBe('');
    });

    it('does not return empty when @ exists with empty domain (domain is "" not undefined)', () => {
      expect(normalizeEmail('user@')).toBe('user@');
    });

    it('does not return empty when @ exists with empty local (local is "" not undefined)', () => {
      expect(normalizeEmail('@example.com')).toBe('@example.com');
    });

    it('reaches the return path with both local and domain defined', () => {
      expect(normalizeEmail('a@b.co')).toBe('a@b.co');
    });

    it('returns empty before line 10 even when a + appears without @', () => {
      expect(normalizeEmail('user+tag')).toBe('');
    });
  });

  describe('line 10: base = local.split("+")[0] ?? ""', () => {
    it('keeps the local part unchanged when there is no +', () => {
      expect(normalizeEmail('user@example.com')).toBe('user@example.com');
    });

    it('drops a single +tag suffix', () => {
      expect(normalizeEmail('user+tag@example.com')).toBe('user@example.com');
    });

    it('keeps only the segment before the first + when multiple + appear', () => {
      expect(normalizeEmail('a+b+c@example.com')).toBe('a@example.com');
    });

    it('handles consecutive plus signs by keeping the prefix before the first', () => {
      expect(normalizeEmail('user++tag@example.com')).toBe('user@example.com');
    });

    it('yields empty base when the local part starts with + (empty before +)', () => {
      expect(normalizeEmail('+tag@example.com')).toBe('@example.com');
    });

    it('yields empty base when the local part is only a single +', () => {
      expect(normalizeEmail('+@example.com')).toBe('@example.com');
    });

    it('preserves a + in the domain part untouched', () => {
      expect(normalizeEmail('user@ex+ample.com')).toBe('user@ex+ample.com');
    });
  });

  describe('line 11: return `${base}@${domain}`', () => {
    it('joins trimmed/lowercased base and domain with @', () => {
      expect(normalizeEmail('  Alice+Promo@Example.ORG ')).toBe('alice@example.org');
    });

    it('joins empty base with non-empty domain', () => {
      expect(normalizeEmail('@Example.COM')).toBe('@example.com');
    });

    it('joins non-empty base with empty domain', () => {
      expect(normalizeEmail('User+Tag@')).toBe('user@');
    });

    it('joins two empty strings when input is a single @', () => {
      expect(normalizeEmail('@')).toBe('@');
    });
  });
});
