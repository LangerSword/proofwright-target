import { describe, expect, it } from 'vitest';
import { isValidCardNumber } from '../../src/validators/card';

describe('isValidCardNumber length guard and Luhn', () => {
  it('rejects a Luhn-valid number one digit below the 12-digit minimum', () => {
    expect(isValidCardNumber('41111111112')).toBe(false);
  });

  it('accepts a Luhn-valid number at the 12-digit minimum', () => {
    expect(isValidCardNumber('411111111117')).toBe(true);
  });

  it('accepts a Luhn-valid number at the 19-digit maximum', () => {
    expect(isValidCardNumber('4111111111111111110')).toBe(true);
  });

  it('rejects a Luhn-valid number one digit above the 19-digit maximum', () => {
    expect(isValidCardNumber('41111111111111111115')).toBe(false);
  });

  it('rejects an in-range number that fails the Luhn check', () => {
    expect(isValidCardNumber('411111111118')).toBe(false);
  });

  it('ignores non-digit characters before checking length and Luhn', () => {
    expect(isValidCardNumber('4111 1111 1117')).toBe(true);
    expect(isValidCardNumber('4111-1111-1118')).toBe(false);
  });
});
