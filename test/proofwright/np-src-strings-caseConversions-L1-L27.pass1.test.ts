import { describe, expect, it } from 'vitest';
import { caseStyle, toKebabCase, toPascalCase, toSnakeCase } from '../../src/strings/caseConversions';

describe('case conversions (src/strings/caseConversions.ts lines 1-27)', () => {
  it('toKebabCase handles boundaries and repeated separators', () => {
    expect(toKebabCase('helloWorld')).toBe('hello-world');
    expect(toKebabCase('  hello__world  ')).toBe('hello-world');
    expect(toKebabCase('--already-kebab--')).toBe('already-kebab');
    expect(toKebabCase('')).toBe('');
    expect(toKebabCase('___')).toBe('');
  });

  it('toSnakeCase is kebab with underscores', () => {
    expect(toSnakeCase('helloWorld')).toBe('hello_world');
    expect(toSnakeCase('--already-kebab--')).toBe('already_kebab');
  });

  it('toPascalCase capitalizes every non-empty part', () => {
    expect(toPascalCase('helloWorld')).toBe('HelloWorld');
    expect(toPascalCase('--already-kebab--')).toBe('AlreadyKebab');
    expect(toPascalCase('')).toBe('');
    expect(toPascalCase('___')).toBe('');
  });

  it('caseStyle detects the first matching style', () => {
    expect(caseStyle('kebab-case')).toBe('kebab');
    expect(caseStyle('snake_case')).toBe('snake');
    expect(caseStyle('PascalCase')).toBe('pascal');
    expect(caseStyle('camelCase')).toBe('camel');
    expect(caseStyle('lowercase')).toBe('lower');
    expect(caseStyle('')).toBe('lower');
  });
});
