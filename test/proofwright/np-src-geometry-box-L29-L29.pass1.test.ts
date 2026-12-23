import { describe, expect, it } from 'vitest';
import { boxFitsInBox } from '../../src/geometry/box';

describe('boxFitsInBox (src/geometry/box.ts line 29)', () => {
  it('returns true when the first box is strictly smaller in every dimension', () => {
    expect(boxFitsInBox(1, 2, 3, 4, 5, 6)).toBe(true);
  });

  it('returns true on exact dimension equality in every position', () => {
    expect(boxFitsInBox(2, 3, 4, 2, 3, 4)).toBe(true);
  });

  it('returns true when each dimension is compared to the matching dimension of the outer box', () => {
    // length is larger than outer width/height but still fits outer length
    expect(boxFitsInBox(5, 1, 1, 5, 2, 2)).toBe(true);
    // width is larger than outer length/height but still fits outer width
    expect(boxFitsInBox(1, 5, 1, 2, 5, 2)).toBe(true);
    // height is larger than outer length/width but still fits outer height
    expect(boxFitsInBox(1, 1, 5, 2, 2, 5)).toBe(true);
  });

  it('returns false when only length exceeds the outer length', () => {
    expect(boxFitsInBox(4, 2, 2, 3, 5, 5)).toBe(false);
  });

  it('returns false when only width exceeds the outer width', () => {
    expect(boxFitsInBox(2, 4, 2, 5, 3, 5)).toBe(false);
  });

  it('returns false when only height exceeds the outer height', () => {
    expect(boxFitsInBox(2, 2, 4, 5, 5, 3)).toBe(false);
  });

  it('returns false when every dimension exceeds the outer box', () => {
    expect(boxFitsInBox(4, 5, 6, 1, 2, 3)).toBe(false);
  });

  it('treats zero dimensions as fitting when the outer dimension is at least zero', () => {
    expect(boxFitsInBox(0, 0, 0, 0, 0, 0)).toBe(true);
    expect(boxFitsInBox(1, 1, 1, 1, 1, 1)).toBe(true);
    expect(boxFitsInBox(0, 1, 1, 0, 1, 1)).toBe(true);
  });
});
