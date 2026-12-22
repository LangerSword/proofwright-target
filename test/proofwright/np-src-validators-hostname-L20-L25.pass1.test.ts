import { describe, expect, it } from 'vitest';
import { hostnameTld, isValidHostname } from '../../src/validators/hostname';

describe('hostnameTld (src/validators/hostname.ts lines 20-25)', () => {
  it('returns null for an empty string (invalid branch executes line 21)', () => {
    expect(hostnameTld('')).toBe(null);
  });

  it('returns null for uppercase hostnames rejected by the lowercase regex', () => {
    expect(hostnameTld('Example.com')).toBe(null);
    expect(hostnameTld('EXAMPLE.COM')).toBe(null);
  });

  it('returns null for leading-hyphen labels', () => {
    expect(hostnameTld('-example.com')).toBe(null);
    expect(hostnameTld('-bad')).toBe(null);
  });

  it('returns null for hostnames with empty labels', () => {
    expect(hostnameTld('example..com')).toBe(null);
    expect(hostnameTld('example.')).toBe(null);
    expect(hostnameTld('.example.com')).toBe(null);
  });

  it('returns null when a label exceeds 63 characters', () => {
    const longLabel = 'a'.repeat(64);
    expect(isValidHostname(`${longLabel}.com`)).toBe(false);
    expect(hostnameTld(`${longLabel}.com`)).toBe(null);
  });

  it('returns null when total length exceeds 253 characters', () => {
    const validLabel = 'a'.repeat(63);
    const atLimit = [validLabel, validLabel, validLabel, 'a'.repeat(61)].join('.');
    expect(atLimit.length).toBe(253);
    expect(hostnameTld(atLimit)).toBe('a'.repeat(61));

    const overLimit = [validLabel, validLabel, validLabel, 'a'.repeat(62)].join('.');
    expect(overLimit.length).toBe(254);
    expect(hostnameTld(overLimit)).toBe(null);
  });

  it('returns the last label for a valid two-label hostname (parts.length === 2 boundary)', () => {
    expect(hostnameTld('example.com')).toBe('com');
    expect(hostnameTld('ab.cd')).toBe('cd');
  });

  it('returns the last label for hostnames with three or more labels', () => {
    expect(hostnameTld('a.b.c')).toBe('c');
    expect(hostnameTld('www.example.co.uk')).toBe('uk');
  });

  it('returns an empty string for a valid single-label hostname (parts.length === 1 side of < 2)', () => {
    expect(hostnameTld('localhost')).toBe('');
    expect(hostnameTld('a')).toBe('');
    expect(hostnameTld('my-host123')).toBe('');
  });

  it('treats the 63-character label boundary as valid and 64 as invalid', () => {
    const label63 = 'a'.repeat(63);
    expect(hostnameTld(`x.${label63}`)).toBe(label63);
    expect(hostnameTld(`x.${label63}b`)).toBe(null);
  });

  it('accepts digits and hyphens inside labels and returns the trailing label', () => {
    expect(hostnameTld('123.example-1')).toBe('example-1');
    expect(hostnameTld('web-01.internal')).toBe('internal');
  });

  it('rejects characters outside [a-z0-9.-]', () => {
    expect(hostnameTld('exa_mple.com')).toBe(null);
    expect(hostnameTld('example.com/path')).toBe(null);
    expect(hostnameTld('example com')).toBe(null);
  });
});
