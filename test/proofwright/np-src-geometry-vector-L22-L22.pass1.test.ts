import { describe, expect, it } from "vitest";
import { areOrthogonal } from "../../src/geometry/vector";

describe("areOrthogonal (line 22) === and && operands", () => {
  it("returns true when dot product is zero and both vectors are non-zero", () => {
    expect(areOrthogonal({ x: 1, y: 0 }, { x: 0, y: 1 })).toBe(true);
    expect(areOrthogonal({ x: 3, y: 4 }, { x: -4, y: 3 })).toBe(true);
  });

  it("returns false when only the dot product is non-zero", () => {
    expect(areOrthogonal({ x: 1, y: 1 }, { x: 1, y: 1 })).toBe(false);
    expect(areOrthogonal({ x: 1, y: 0 }, { x: 1, y: 0 })).toBe(false);
  });

  it("returns false when only the first vector is zero", () => {
    expect(areOrthogonal({ x: 0, y: 0 }, { x: 0, y: 1 })).toBe(false);
  });

  it("returns false when only the second vector is zero", () => {
    expect(areOrthogonal({ x: 0, y: 1 }, { x: 0, y: 0 })).toBe(false);
  });

  it("returns false for both vectors zero", () => {
    expect(areOrthogonal({ x: 0, y: 0 }, { x: 0, y: 0 })).toBe(false);
  });

  it("uses rounded vector length threshold for the > 0 check", () => {
    expect(areOrthogonal({ x: 0.001, y: 0 }, { x: 0, y: 1 })).toBe(true);
    expect(areOrthogonal({ x: 0.0004, y: 0 }, { x: 0, y: 1 })).toBe(false);
    expect(areOrthogonal({ x: 1, y: 0 }, { x: 0, y: 0.001 })).toBe(true);
    expect(areOrthogonal({ x: 1, y: 0 }, { x: 0, y: 0.0004 })).toBe(false);
  });
});
