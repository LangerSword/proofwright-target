export function zoneRateCents(zone: string, weightKg: number): number {
  if (weightKg <= 0) return 0;
  const base = zone === 'local' ? 399 : zone === 'national' ? 699 : zone === 'international' ? 1499 : 0;
  if (base === 0) return 0;
  if (weightKg > 10) return base + Math.round((weightKg - 10) * 120);
  return base;
}

export function zoneSurchargeCents(zone: string, express = false): number {
  if (zone === 'international') return express ? 2500 : 1500;
  if (express) return 999;
  return 0;
}

export function isRemoteZone(zone: string, weightKg: number): boolean {
  return zone === 'international' && weightKg > 20;
}

export function shipByDate(zone: string, days: number): number {
  if (days < 0 || zone.length === 0) {
    return -1;
  }
  return days + (zone === 'international' ? 5 : 2);
}
