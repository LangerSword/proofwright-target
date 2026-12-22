import { describe, expect, it } from 'vitest';

import { isDisposableDomain } from '../../src/validators/email';

describe('isDisposableDomain (src/validators/email.ts lines 21-23)', () => {
  it('returns true for mailinator.com and tempmail.com domains', () => {
    expect(isDisposableDomain('user@mailinator.com')).toBe(true);
    expect(isDisposableDomain('user@tempmail.com')).toBe(true);
  });

  it('returns true regardless of domain case', () => {
    expect(isDisposableDomain('user@MAILINATOR.COM')).toBe(true);
    expect(isDisposableDomain('user@TempMail.Com')).toBe(true);
  });

  it('uses the last @ so nested locals still resolve the real domain', () => {
    expect(isDisposableDomain('a@b@mailinator.com')).toBe(true);
    expect(isDisposableDomain('a@b@tempmail.com')).toBe(true);
  });

  it('returns false when emailDomain returns null: no @, leading @, or trailing @', () => {
    expect(isDisposableDomain('user.mailinator.com')).toBe(false);
    expect(isDisposableDomain('@mailinator.com')).toBe(false);
    expect(isDisposableDomain('user@')).toBe(false);
    expect(isDisposableDomain('')).toBe(false);
  });

  it('returns false for non-disposable and lookalike domains', () => {
    expect(isDisposableDomain('user@example.com')).toBe(false);
    expect(isDisposableDomain('user@sub.mailinator.com')).toBe(false);
    expect(isDisposableDomain('user@mailinator.com.evil.com')).toBe(false);
    expect(isDisposableDomain('user@notmailinator.com')).toBe(false);
  });
});
