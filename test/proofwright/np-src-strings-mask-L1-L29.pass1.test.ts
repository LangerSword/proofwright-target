import { describe, expect, it } from 'vitest';
import {
  maskEmail,
  maskName,
  maskPhone,
  redactIfNeeded,
  redactSecrets,
} from '../../src/strings/mask';

describe('mask helpers (src/strings/mask.ts lines 1-29)', () => {
  it('maskEmail keeps the first local char and the full domain', () => {
    expect(maskEmail('alice@example.com')).toBe('a***@example.com');
    expect(maskEmail('a@b.co')).toBe('***'); // a one-character local collapses
    expect(maskEmail('ab@b.co')).toBe('a***@b.co');
  });

  it('maskEmail collapses short or local-less input to ***', () => {
    expect(maskEmail('x@y.co')).toBe('***'); // one-character local collapses
    expect(maskEmail('@y.co')).toBe('***');
    expect(maskEmail('x')).toBe('***');
    expect(maskEmail('')).toBe('***');
  });

  it('maskPhone strips non-digits and keeps the last four', () => {
    expect(maskPhone('(555) 123-4567')).toBe('******4567');
    expect(maskPhone('5551234567')).toBe('******4567');
    expect(maskPhone('1234')).toBe('1234');
    expect(maskPhone('12345')).toBe('*2345');
    expect(maskPhone('abc')).toBe(''); // digits only, so nothing is left
  });

  it('redactSecrets replaces cards and emails with placeholders', () => {
    expect(redactSecrets('card 4111 1111 1111 1111 here')).toBe('card [card] here');
    expect(redactSecrets('card 4111-1111-1111-1111 here')).toBe('card [card] here');
    expect(redactSecrets('mail alice@example.com now')).toBe('mail [email] now');
    expect(redactSecrets('4111111111111111')).toBe('[card]');
  });

  it('redactIfNeeded is a no-op when disabled and redacts when enabled', () => {
    expect(redactSecrets('nothing')).toBe('nothing');
    expect(redactIfNeeded('card 4111 1111 1111 1111', false)).toBe('card 4111 1111 1111 1111');
    expect(redactIfNeeded('card 4111 1111 1111 1111')).toBe('card [card]');
    expect(redactIfNeeded('', true)).toBe('');
  });

  it('maskName keeps the first char and masks the rest', () => {
    expect(maskName('Ann')).toBe('A**');
    expect(maskName('A')).toBe('A');
    expect(maskName('')).toBe('');
  });
});
