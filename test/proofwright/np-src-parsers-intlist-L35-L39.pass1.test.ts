import { describe, expect, it } from "vitest";
import { isSortedIntList } from "../../src/parsers/intList";

describe("isSortedIntList (src/parsers/intList.ts lines 35-39)", () => {
  it("returns true for empty string, whitespace-only, and single-element inputs (loop body never runs)", () => {
    expect(isSortedIntList("")).toBe(true);
    expect(isSortedIntList("   ")).toBe(true);
    expect(isSortedIntList("5")).toBe(true);
    expect(isSortedIntList("-7")).toBe(true);
  });

  it("returns true for strictly ascending lists", () => {
    expect(isSortedIntList("1,2,3")).toBe(true);
    expect(isSortedIntList("0,10,20,30")).toBe(true);
    expect(isSortedIntList("-10,-5,0,5")).toBe(true);
  });

  it("returns true for equal adjacent values (strict < only, so <= must not flip)", () => {
    expect(isSortedIntList("1,1")).toBe(true);
    expect(isSortedIntList("1,2,2,3")).toBe(true);
    expect(isSortedIntList("-5,-5")).toBe(true);
    expect(isSortedIntList("7,7,7")).toBe(true);
  });

  it("returns false for descending adjacent pair", () => {
    expect(isSortedIntList("2,1")).toBe(false);
    expect(isSortedIntList("3,2,1")).toBe(false);
  });

  it("returns false when the sole descent is at index 2 (catches skipped-index loop increments)", () => {
    expect(isSortedIntList("1,2,1")).toBe(false);
    expect(isSortedIntList("1,2,3,4,3")).toBe(false);
  });

  it("returns false for negative descent", () => {
    expect(isSortedIntList("0,-1")).toBe(false);
    expect(isSortedIntList("-1,-2,-3")).toBe(false);
  });

  it("ignores non-integer and empty tokens via parseIntList before checking order", () => {
    expect(isSortedIntList("1, x, 2")).toBe(true);
    expect(isSortedIntList("2, x, 1")).toBe(false);
    expect(isSortedIntList("1,2,")).toBe(true);
    expect(isSortedIntList(",2,1,")).toBe(false);
  });
});
