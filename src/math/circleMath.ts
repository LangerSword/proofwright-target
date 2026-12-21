export function circleArea(radius: number): number {
  if (radius < 0) return 0;
  return Math.round(Math.PI * radius * radius * 100) / 100;
}

export function circleCircumference(radius: number): number {
  if (radius < 0) return 0;
  return Math.round(2 * Math.PI * radius * 100) / 100;
}

export function circleContains(radius: number, distance: number): boolean {
  return radius >= 0 && distance <= radius;
}

export function circleSectorArea(radius: number, degrees: number): number {
  if (radius < 0 || degrees < 0 || degrees > 360) return 0;
  return Math.round(((Math.PI * radius * radius * degrees) / 360) * 100) / 100;
}
