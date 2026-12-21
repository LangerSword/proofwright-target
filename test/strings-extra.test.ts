import { describe, expect, it } from 'vitest';
import { toKebabCase, toSnakeCase } from '../src/strings/caseConversions';
import { collapseSpaces, hasWhitespaceOnly, trimLines } from '../src/strings/whitespace';
import { normalizeForPalindrome, isPalindrome } from '../src/strings/palindrome';
import { sortLetters, isAnagram, anagramGroupKey } from '../src/strings/anagram';
import { levenshteinDistance, similarityRatio } from '../src/strings/levenshtein';
import { reverseChars, reverseWords } from '../src/strings/reverse';
import { wrapText, indentLines, countLines } from '../src/strings/wrap';
import { quoteText, isQuoted, unquoteText } from '../src/strings/quote';
import { acronym, abbreviatePhrase } from '../src/strings/abbreviate';
import { countVowels, countConsonants } from '../src/strings/charStats';

describe('strings extras', () => {
  it('converts between identifier case styles', () => {
    expect(toKebabCase('helloWorld Again')).toBe('hello-world-again');
    expect(toKebabCase('Hello World')).toBe('hello-world');
    expect(toSnakeCase('helloWorld')).toBe('hello_world');
  });

  it('normalizes whitespace in text', () => {
    expect(collapseSpaces(' a\t b\n c ')).toBe('a b c');
    expect(hasWhitespaceOnly('  ')).toBe(true);
    expect(hasWhitespaceOnly('')).toBe(false);
    expect(trimLines(' a \n b ')).toBe('a\nb');
  });

  it('checks palindrome text', () => {
    expect(normalizeForPalindrome('A man, a plan!')).toBe('amanaplan');
    expect(isPalindrome('Racecar')).toBe(true);
    expect(isPalindrome('hello')).toBe(false);
    expect(isPalindrome('')).toBe(false);
  });

  it('groups anagrams by sorted letters', () => {
    expect(sortLetters('Listen!')).toBe('eilnst');
    expect(isAnagram('listen', 'silent')).toBe(true);
    expect(isAnagram('cat', 'dog')).toBe(false);
    expect(anagramGroupKey('Listen!')).toBe('eilnst');
    expect(anagramGroupKey('...')).toBe('');
  });

  it('measures edit distance between strings', () => {
    expect(levenshteinDistance('kitten', 'sitting')).toBe(3);
    expect(levenshteinDistance('', 'abc')).toBe(3);
    expect(similarityRatio('abc', 'abc')).toBe(1);
    expect(similarityRatio('', '')).toBe(1);
  });

  it('reverses characters and words', () => {
    expect(reverseChars('abc')).toBe('cba');
    expect(reverseWords(' one two three ')).toBe('three two one');
    expect(reverseWords('   ')).toBe('');
  });

  it('wraps and indents multiline text', () => {
    expect(wrapText('one two three four', 9)).toEqual(['one two', 'three', 'four']);
    expect(wrapText('', 5)).toEqual([]);
    expect(() => wrapText('abc', 0)).toThrow();
    expect(indentLines('a\nb')).toBe('  a\n  b');
    expect(countLines('')).toBe(0);
    expect(countLines('a\nb')).toBe(2);
  });

  it('quotes and unquotes strings', () => {
    expect(quoteText('say "hi"')).toBe('"say \\"hi\\""');
    expect(isQuoted('"x"')).toBe(true);
    expect(isQuoted('x')).toBe(false);
    expect(isQuoted('"')).toBe(false);
    expect(unquoteText('"a\\"b"')).toBe('a"b');
    expect(unquoteText('plain')).toBe('plain');
  });

  it('builds acronyms and shortened phrases', () => {
    expect(acronym('portable network graphics')).toBe('PNG');
    expect(abbreviatePhrase('short', 12)).toBe('short');
    expect(abbreviatePhrase('a very long phrase indeed', 10)).toBe('a…');
    expect(abbreviatePhrase('Supercalifragilistic', 10)).toBe('Supercali…');
  });

  it('counts character classes', () => {
    expect(countVowels('Education')).toBe(5);
    expect(countVowels('rhythm')).toBe(0);
    expect(countConsonants('Education')).toBe(4);
    expect(countConsonants('aeiou')).toBe(0);
  });
});
