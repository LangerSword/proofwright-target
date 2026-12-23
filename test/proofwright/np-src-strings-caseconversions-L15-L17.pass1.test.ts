import { describe, expect, it } from 'vitest';
import { toKebabCase, toPascalCase, toSnakeCase } from '../../src/strings/caseConversions';

describe('toPascalCase (src/strings/caseConversions.ts lines 15-17)', () => {
  it('capitalizes a single lowercase segment', () => {
    expect(toPascalCase('hello')).toBe('Hello');
    expect(toPascalCase('a')).toBe('A');
  });

  it('joins multiple segments from camelCase, kebab-case, snake_case and whitespace', () => {
    expect(toPascalCase('helloWorld')).toBe('HelloWorld');
    expect(toPascalCase('hello-world')).toBe('HelloWorld');
    expect(toPascalCase('hello_world')).toBe('HelloWorld');
    expect(toPascalCase('hello world')).toBe('HelloWorld');
    expect(toPascalCase('hello  __--world')).toBe('HelloWorld');
  });

  it('lowercases remainder of each segment and uppercases only its first character', () => {
    expect(toPascalCase('HELLO WORLD')).toBe('HelloWorld');
    expect(toPascalCase('hELLo wORld')).toBe('HElloWOrld');
    expect(toPascalCase('fooBAR')).toBe('FooBar');
    expect(toPascalCase('a1b2 c3d4')).toBe('A1b2C3d4');
  });

  it('preserves leading digits as segment first character', () => {
    expect(toPascalCase('123 abc')).toBe('123Abc');
    expect(toPascalCase('2fast 2furious')).toBe('2fast2furious');
  });

  it('returns empty string for empty input and for inputs with only separators', () => {
    expect(toPascalCase('')).toBe('');
    expect(toPascalCase('---')).toBe('');
    expect(toPascalCase('___')).toBe('');
    expect(toPascalCase('   ')).toBe('');
    expect(toPascalCase(' - _ ')).toBe('');
  });

  it('trims leading and trailing separators before splitting segments', () => {
    expect(toPascalCase('-hello-world-')).toBe('HelloWorld');
    expect(toPascalCase('__foo_bar__')).toBe('FooBar');
    expect(toPascalCase('  spaced  out  ')).toBe('SpacedOut');
  });

  it('keeps the sibling conversions consistent for the same inputs', () => {
    expect(toKebabCase('helloWorld')).toBe('hello-world');
    expect(toSnakeCase('helloWorld')).toBe('hello_world');
  });
});
