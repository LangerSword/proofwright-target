import { describe, expect, it } from "vitest";
import { snapToGrid } from "../../src/math/roundingMath";

describe("snapToGrid step guard and grid rounding (lines 17-18)", () => {
  it("returns the original value when step is exactly zero", () => {
    expect(snapToGrid(2.2, 0, 0)).toBe(2.2);
    expect(snapToGrid(7, 3, 0)).toBe(7);
  });

  it("returns the original value one step below zero (negative step)", () => {
    expect(snapToGrid(2.2, 0, -Number.MIN_VALUE)).toBe(2.2);
    expect(snapToGrid(7, 3, -1)).toBe(7);
    expect(snapToGrid(-4.5, 1, -0.5)).toBe(-4.5);
  });

  it("enters the grid branch one step above zero (positive step)", () => {
    expect(snapToGrid(2, 2, Number.MIN_VALUE)).toBe(2);
    expect(snapToGrid(2.2, 0, 1)).toBe(2);
    expect(snapToGrid(2.2, 0, 0.5)).toBe(2);
    expect(snapToGrid(2.3, 0, 0.5)).toBe(2.5);
  });

  it("rounds half-way values upward via Math.round around origin", () => {
    expect(snapToGrid(0.5, 0, 1)).toBe(1);
    expect(snapToGrid(1.5, 0, 1)).toBe(2);
    expect(snapToGrid(2.5, 0, 1)).toBe(3);
    expect(snapToGrid(0.25, 0, 0.5)).toBe(0.5);
    expect(snapToGrid(0.75, 0, 0.5)).toBe(1);
  });

  it("snaps relative to a non-zero origin", () => {
    expect(snapToGrid(10, 3, 2)).toBe(11);
    expect(snapToGrid(10, 4, 3)).toBe(10);
    expect(snapToGrid(5, 5, 2)).toBe(5);
    expect(snapToGrid(1, 5, 2)).toBe(1);
    expect(snapToGrid(8, 5, 2)).toBe(9);
  });

  it("handles negative values and negative origins", () => {
    expect(snapToGrid(-2.2, 0, 1)).toBe(-2);
    expect(snapToGrid(-0.5, 0, 1)).toBe(0);
    expect(snapToGrid(-2.3, 0, 0.5)).toBe(-2.5);
    expect(snapToGrid(-7, -3, 2)).toBe(-7);
    expect(snapToGrid(-10, -5, 3)).toBe(-11);
  });
});
