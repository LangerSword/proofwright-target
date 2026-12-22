/**
 * Unit np-src-geometry-vector-L16-L18 — src/geometry/vector.ts, normalizeVector (lines 16-18).
 *
 * Observed source:
 *   16  const length = vectorLength(v);
 *   17  if (length === 0) return null;
 *   18  return { x: Math.round((v.x / length) * 1000) / 1000, y: Math.round((v.y / length) * 1000) / 1000 };
 *
 * Kill matrix: line -> site -> mutation -> test name
 *   L16 -> `length = vectorLength(v)` (length=5 for {3,4}) -> constant 1000->999/1001, /length->*length, delete line
 *          -> 'normalizes a 3-4-5 vector to exact 0.6 and 0.8 (line 16 length derivation)'
 *   L16/L18 -> length=0 via vectorLength rounding boundary -> vectorLength scale change
 *          -> 'treats vectors whose vectorLength rounds to 0 as zero length (boundary)'
 *   L17 -> `length === 0` -> `!== 0` -> zero-length returns object instead of null
 *          -> 'returns null when length is exactly 0 (boundary equality)'
 *   L17 -> `length === 0` -> `length === 1` (constant 0->1) -> zero no longer returns null
 *          -> 'returns null when length is exactly 0 (boundary equality)'
 *   L17 -> deletion of `if (...) return null` -> zero-length divides by zero
 *          -> 'returns null when length is exactly 0 (boundary equality)'
 *   L17 -> early return raised to `length >= 0` -> all inputs return null
 *          -> 'normalizes a 3-4-5 vector to exact 0.6 and 0.8 (line 16 length derivation)'
 *   L18 -> `* 1000` -> `/ 1000` or `* 999`/`* 1001` -> rounding scale change
 *          -> 'rounds normalized components to exactly 3 decimals (line 18 scale 1000)'
 *   L18 -> `v.x / length` -> `v.x * length` or negation removal
 *          -> 'normalizes negative and axis-aligned vectors with exact signs (line 18)'
 */
import { describe, expect, it } from "vitest";
import { normalizeVector } from "../../src/geometry/vector";

describe("normalizeVector (src/geometry/vector.ts lines 16-18)", () => {
  it("returns null when length is exactly 0 (line 17 boundary equality)", () => {
    expect(normalizeVector({ x: 0, y: 0 })).toBeNull();
    expect(normalizeVector({ x: 0, y: 0 })).toEqual(null);
  });

  it("treats vectors whose vectorLength rounds to 0 as zero length (line 16/17 boundary)", () => {
    // 0.0001^2 * 2 = 2e-8, sqrt = 0.0001414 -> *1000 = 0.1414 -> Math.round = 0 -> length 0
    expect(normalizeVector({ x: 0.0001, y: 0.0001 })).toBeNull();
  });

  it("normalizes a 3-4-5 vector to exact 0.6 and 0.8 (line 16 length derivation)", () => {
    expect(normalizeVector({ x: 3, y: 4 })).toEqual({ x: 0.6, y: 0.8 });
  });

  it("returns a fresh object, not the input reference (line 18 object literal)", () => {
    const input = { x: 3, y: 4 };
    const result = normalizeVector(input);
    expect(result).not.toBe(input);
    expect(result).toEqual({ x: 0.6, y: 0.8 });
  });

  it("rounds normalized components to exactly 3 decimals (line 18 scale 1000)", () => {
    // vectorLength({1,1}) = Math.round(sqrt(2)*1000)/1000 = 1414/1000 = 1.414
    // 1 / 1.414 = 0.7072135... * 1000 = 707.2135... -> 707 / 1000 = 0.707
    expect(normalizeVector({ x: 1, y: 1 })).toEqual({ x: 0.707, y: 0.707 });
    // vectorLength({1,0}) = 1 -> {x: round(1000)/1000 = 1, y: 0}
    expect(normalizeVector({ x: 1, y: 0 })).toEqual({ x: 1, y: 0 });
  });

  it("normalizes negative and axis-aligned vectors with exact signs (line 18)", () => {
    expect(normalizeVector({ x: 0, y: -2 })).toEqual({ x: 0, y: -1 });
    expect(normalizeVector({ x: -3, y: -4 })).toEqual({ x: -0.6, y: -0.8 });
    expect(normalizeVector({ x: -1, y: 1 })).toEqual({ x: -0.707, y: 0.707 });
  });
});
