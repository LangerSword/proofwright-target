import { describe, expect, it } from 'vitest';
import { pluralize } from '../../src/formatters/pluralize';

describe('pluralize (src/formatters/pluralize.ts line 3)', () => {
  it('returns the singular word when count is exactly 1', () => {
    expect(pluralize('cat', 1)).toBe('cat');
    expect(pluralize('box', 1)).toBe('box');
    expect(pluralize('city', 1)).toBe('city');
    expect(pluralize('child', 1, 'children')).toBe('child');
  });

  it('does not take the singular branch for 0, 2 or -1', () => {
    expect(pluralize('cat', 0)).toBe('cats');
    expect(pluralize('cat', 2)).toBe('cats');
    expect(pluralize('cat', -1)).toBe('cats');
    expect(pluralize('box', 0)).toBe('boxes');
    expect(pluralize('box', 2)).toBe('boxes');
    expect(pluralize('city', 0)).toBe('cities');
    expect(pluralize('city', 2)).toBe('cities');
    expect(pluralize('city', -1)).toBe('cities');
  });

  it('returns the explicit plural override for every count other than 1', () => {
    expect(pluralize('child', 0, 'children')).toBe('children');
    expect(pluralize('child', 2, 'children')).toBe('children');
    expect(pluralize('child', -1, 'children')).toBe('children');
  });

  it('returns the singular word at count 1 even when a plural override is supplied', () => {
    expect(pluralize('child', 1, 'children')).toBe('child');
    expect(pluralize('person', 1, 'people')).toBe('person');
  });
});
