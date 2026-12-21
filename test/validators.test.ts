import { describe, expect, it } from 'vitest';
import { isValidPort } from '../src/validators/port';
import { isValidEmail } from '../src/validators/email';
import { hasMinLength } from '../src/validators/password';
import { maskCardNumber, luhnCheck } from '../src/validators/card';
import { isValidIPv4, isPrivateIPv4 } from '../src/validators/ipv4';

describe('validators', () => {
  it('accepts only integer ports in range', () => {
    expect(isValidPort(1)).toBe(true);
    expect(isValidPort(65535)).toBe(true);
    expect(isValidPort(0)).toBe(false);
    expect(isValidPort(65536)).toBe(false);
    expect(isValidPort(80.5)).toBe(false);
  });

  it('checks email shape', () => {
    expect(isValidEmail('dev@example.com')).toBe(true);
    expect(isValidEmail('not-an-email')).toBe(false);
  });

  it('enforces a minimum password length', () => {
    expect(hasMinLength('12345678')).toBe(true);
    expect(hasMinLength('short')).toBe(false);
  });

  it('masks card numbers to the last four digits', () => {
    expect(maskCardNumber('4111 1111 1111 1234')).toBe('**** **** **** 1234');
  });

  it('validates IPv4 addresses', () => {
    expect(isValidIPv4('192.168.0.1')).toBe(true);
    expect(isValidIPv4('256.1.1.1')).toBe(false);
    expect(isValidIPv4('1.2.3')).toBe(false);
  });

  it('runs the Luhn checksum', () => {
    expect(luhnCheck('4111111111111111')).toBe(true);
    expect(luhnCheck('4111111111111112')).toBe(false);
    expect(luhnCheck('1234')).toBe(false);
  });

  it('recognizes private IPv4 ranges', () => {
    expect(isPrivateIPv4('10.0.0.1')).toBe(true);
    expect(isPrivateIPv4('172.16.5.4')).toBe(true);
    expect(isPrivateIPv4('172.32.0.1')).toBe(false);
    expect(isPrivateIPv4('192.168.1.1')).toBe(true);
    expect(isPrivateIPv4('8.8.8.8')).toBe(false);
    expect(isPrivateIPv4('bad')).toBe(false);
  });
});
