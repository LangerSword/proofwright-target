import { describe, expect, it } from 'vitest';
import { isImagePath } from '../../src/formatters/filePathLabel';

describe('isImagePath (src/formatters/filePathLabel.ts lines 22-23)', () => {
  it('returns true for png, jpg, gif and webp extensions', () => {
    expect(isImagePath('photo.png')).toBe(true);
    expect(isImagePath('photo.jpg')).toBe(true);
    expect(isImagePath('anim.gif')).toBe(true);
    expect(isImagePath('cover.webp')).toBe(true);
  });

  it('returns true for each supported extension regardless of path shape', () => {
    expect(isImagePath('/a/b/c/pic.png')).toBe(true);
    expect(isImagePath('C:\\dir\\pic.jpg')).toBe(true);
    expect(isImagePath('a.b.gif')).toBe(true);
    expect(isImagePath('file.webp/')).toBe(true);
  });

  it('matches extensions case-insensitively via extensionOf', () => {
    expect(isImagePath('PHOTO.PNG')).toBe(true);
    expect(isImagePath('Photo.JpG')).toBe(true);
    expect(isImagePath('ANIM.GIF')).toBe(true);
    expect(isImagePath('COVER.WebP')).toBe(true);
  });

  it('returns false for every non-image extension in the OR chain', () => {
    expect(isImagePath('photo.jpeg')).toBe(false);
    expect(isImagePath('doc.pdf')).toBe(false);
    expect(isImagePath('archive.zip')).toBe(false);
    expect(isImagePath('image.svg')).toBe(false);
    expect(isImagePath('note.png.txt')).toBe(false);
    expect(isImagePath('png')).toBe(false);
  });

  it('returns false when there is no extension', () => {
    expect(isImagePath('README')).toBe(false);
    expect(isImagePath('')).toBe(false);
    expect(isImagePath('.png')).toBe(false);
    expect(isImagePath('file.')).toBe(false);
  });

  it('treats trailing separators as stripped before extension lookup', () => {
    expect(isImagePath('dir.png/')).toBe(true);
    expect(isImagePath('/tmp/')).toBe(false);
  });
});
