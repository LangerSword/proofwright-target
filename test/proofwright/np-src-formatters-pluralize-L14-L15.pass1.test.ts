import { describe, expect, it } from 'vitest';
import { isPluralForm } from '../../src/formatters/pluralize';

describe('isPluralForm (src/formatters/pluralize.ts lines 14-15)', () => {
  // Lines 14-15: `if (word.length < 3) return false;`
  //              `return word.endsWith('s') || word.endsWith('ies');`

  it('returns false one below the length boundary (< 3) even when the word ends with s', () => {
    expect(isPluralForm('is')).toBe(false);
    expect(isPluralForm('es')).toBe(false);
    expect(isPluralForm('as')).toBe(false);
    expect(isPluralForm('')).toBe(false);
  });

  it('returns true at exactly the length boundary (3) when the word ends with s', () => {
    expect(isPluralForm('bus')).toBe(true);
  });

  it('returns false at exactly the length boundary (3) when the word does not end with s or ies', () => {
    expect(isPluralForm('cat')).toBe(false);
    expect(isPluralForm('dog')).toBe(false);
  });

  it('returns true one above the length boundary (4) when the word ends with s', () => {
    expect(isPluralForm('cats')).toBe(true);
    expect(isPluralForm('cars')).toBe(true);
  });

  it('returns false one above the length boundary (4) when the word does not end with s or ies', () => {
    expect(isPluralForm('book')).toBe(false);
    expect(isPluralForm('tree')).toBe(false);
  });

  it('returns true when the word ends with s but not ies (left branch alone)', () => {
    expect(isPluralForm('bus')).toBe(true);
    expect(isPluralForm('cats')).toBe(true);
    expect(isPluralForm('class')).toBe(true);
  });

  it('returns true when the word ends with ies', () => {
    expect(isPluralForm('ties')).toBe(true);
    expect(isPluralForm('bodies')).toBe(true);
    expect(isPluralForm('stories')).toBe(true);
  });

  it('returns false when neither branch holds (both false)', () => {
    expect(isPluralForm('cat')).toBe(false);
    expect(isPluralForm('box')).toBe(false);
    expect(isPluralForm('chur')).toBe(false);
  });
});
