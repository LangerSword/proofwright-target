import { describe, expect, it } from 'vitest';
import { distanceBetween, manhattanDistance, midpoint } from '../src/geometry/point';
import { slope, areParallel, arePerpendicular } from '../src/geometry/line';
import { triangleArea, trianglePerimeter } from '../src/geometry/triangle';
import { polygonPerimeter, polygonArea } from '../src/geometry/polygon';
import { sphereVolume, sphereSurfaceArea } from '../src/geometry/sphere';
import { cylinderVolume, cylinderSurfaceArea } from '../src/geometry/cylinder';
import { coneVolume, coneSlantHeight } from '../src/geometry/cone';
import { boxVolume, boxSurfaceArea, boxDiagonal } from '../src/geometry/box';
import { gridDistance, isGridAdjacent, gridNeighbors } from '../src/geometry/grid';
import { vectorLength, dotProduct, crossProduct } from '../src/geometry/vector';

describe('geometry extras', () => {
  it('measures 2D points', () => {
    const a = { x: 0, y: 0 };
    const b = { x: 3, y: 4 };
    expect(distanceBetween(a, b)).toBe(5);
    expect(manhattanDistance(a, b)).toBe(7);
    expect(midpoint(a, b)).toEqual({ x: 1.5, y: 2 });
  });

  it('works with line slopes', () => {
    expect(slope({ x: 0, y: 0 }, { x: 2, y: 4 })).toBe(2);
    expect(slope({ x: 1, y: 1 }, { x: 1, y: 5 })).toBeNull();
    expect(areParallel(2, 2)).toBe(true);
    expect(areParallel(2, 3)).toBe(false);
    expect(arePerpendicular(2, -0.5)).toBe(true);
    expect(arePerpendicular(null, 1)).toBe(false);
  });

  it('measures triangles', () => {
    expect(triangleArea(4, 5)).toBe(10);
    expect(triangleArea(-1, 5)).toBe(0);
    expect(trianglePerimeter(3, 4, 5)).toBe(12);
    expect(trianglePerimeter(0, 4, 5)).toBe(0);
  });

  it('measures polygons', () => {
    const tri = [{ x: 0, y: 0 }, { x: 3, y: 0 }, { x: 0, y: 4 }];
    const box = [{ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 4, y: 3 }, { x: 0, y: 3 }];
    expect(polygonPerimeter(tri)).toBe(12);
    expect(polygonPerimeter([{ x: 0, y: 0 }])).toBe(0);
    expect(polygonArea(box)).toBe(12);
    expect(polygonArea([{ x: 0, y: 0 }, { x: 1, y: 1 }])).toBe(0);
  });

  it('measures spheres', () => {
    expect(sphereVolume(3)).toBe(113.1);
    expect(sphereVolume(0)).toBe(0);
    expect(sphereSurfaceArea(1)).toBe(12.57);
    expect(sphereSurfaceArea(-1)).toBe(0);
  });

  it('measures cylinders', () => {
    expect(cylinderVolume(2, 3)).toBe(37.7);
    expect(cylinderVolume(0, 3)).toBe(0);
    expect(cylinderSurfaceArea(1, 2)).toBe(18.85);
    expect(cylinderSurfaceArea(1, 0)).toBe(0);
  });

  it('measures cones', () => {
    expect(coneVolume(3, 4)).toBe(37.7);
    expect(coneVolume(0, 4)).toBe(0);
    expect(coneSlantHeight(3, 4)).toBe(5);
    expect(coneSlantHeight(0, 4)).toBe(0);
  });

  it('measures rectangular boxes', () => {
    expect(boxVolume(2, 3, 4)).toBe(24);
    expect(boxVolume(0, 3, 4)).toBe(0);
    expect(boxSurfaceArea(2, 3, 4)).toBe(52);
    expect(boxDiagonal(2, 3, 4)).toBe(5.385);
  });

  it('works with grid cells', () => {
    expect(gridDistance({ row: 0, col: 0 }, { row: 2, col: 3 })).toBe(5);
    expect(isGridAdjacent({ row: 0, col: 0 }, { row: 1, col: 0 })).toBe(true);
    expect(isGridAdjacent({ row: 0, col: 0 }, { row: 1, col: 1 })).toBe(false);
    expect(gridNeighbors({ row: 0, col: 0 }).length).toBe(4);
  });

  it('operates on 2D vectors', () => {
    expect(vectorLength({ x: 3, y: 4 })).toBe(5);
    expect(dotProduct({ x: 1, y: 2 }, { x: 3, y: 4 })).toBe(11);
    expect(crossProduct({ x: 1, y: 2 }, { x: 3, y: 4 })).toBe(-2);
  });
});
