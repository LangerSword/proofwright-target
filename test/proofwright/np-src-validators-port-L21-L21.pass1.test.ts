import { describe, expect, it } from 'vitest';
import { isPrivilegedPort } from '../../src/validators/port';

describe('isPrivilegedPort (line 21 predicate: port > 0 && port < 1024)', () => {
  it('returns false at and below the lower boundary 0', () => {
    expect(isPrivilegedPort(0)).toBe(false);
    expect(isPrivilegedPort(-1)).toBe(false);
  });

  it('returns true at and above the lower boundary 1', () => {
    expect(isPrivilegedPort(1)).toBe(true);
    expect(isPrivilegedPort(2)).toBe(true);
  });

  it('returns true just below the upper boundary 1024', () => {
    expect(isPrivilegedPort(1023)).toBe(true);
  });

  it('returns false at and above the upper boundary 1024', () => {
    expect(isPrivilegedPort(1024)).toBe(false);
    expect(isPrivilegedPort(1025)).toBe(false);
  });

  it('returns true for a typical privileged port and false outside the range', () => {
    expect(isPrivilegedPort(80)).toBe(true);
    expect(isPrivilegedPort(443)).toBe(true);
    expect(isPrivilegedPort(65535)).toBe(false);
    expect(isPrivilegedPort(65536)).toBe(false);
  });
});
