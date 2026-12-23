import { describe, expect, it } from 'vitest';
import { stripUrlExtension } from '../../src/urls/urlExtension';

describe('stripUrlExtension (src/urls/urlExtension.ts lines 14-16)', () => {
  it('returns the url unchanged when the extension length is zero', () => {
    expect(stripUrlExtension('https://a.com/about')).toBe('https://a.com/about');
    expect(stripUrlExtension('')).toBe('');
    expect(stripUrlExtension('https://a.com/about?x=1')).toBe('https://a.com/about?x=1');
  });

  it('returns the url unchanged for boundary inputs where urlExtension yields no extension', () => {
    expect(stripUrlExtension('https://a.com/photo.')).toBe('https://a.com/photo.');
    expect(stripUrlExtension('https://a.com/.env')).toBe('https://a.com/.env');
    expect(stripUrlExtension('https://a.com/photo.JPG/')).toBe('https://a.com/photo.JPG/');
  });

  it('strips a single-character extension at the boundary length of one', () => {
    expect(stripUrlExtension('https://a.com/file.a')).toBe('https://a.com/file');
    expect(stripUrlExtension('file.a')).toBe('file');
  });

  it('strips multi-character extensions regardless of original case', () => {
    expect(stripUrlExtension('https://a.com/photo.JPG')).toBe('https://a.com/photo');
    expect(stripUrlExtension('https://a.com/docs/report.PDF')).toBe('https://a.com/docs/report');
  });

  it('strips only the final extension from names with multiple dots', () => {
    expect(stripUrlExtension('https://a.com/archive.tar.gz')).toBe('https://a.com/archive.tar');
    expect(stripUrlExtension('a.b.c')).toBe('a.b');
  });

  it('strips extensions from relative and bare filenames without a slash', () => {
    expect(stripUrlExtension('photo.jpg')).toBe('photo');
    expect(stripUrlExtension('/a/b/c.txt')).toBe('/a/b/c');
  });
});
