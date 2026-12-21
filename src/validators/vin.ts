const VIN_RE = /^[A-HJ-NPR-Z0-9]{17}$/;

export function isValidVin(value: string): boolean {
  return VIN_RE.test(value) && value.length === 17;
}

export function normalizeVin(value: string): string {
  return value.trim().toUpperCase();
}

export function vinRegion(value: string): string {
  if (!isValidVin(value)) return 'invalid';
  const first = value[0];
  if (first === '1' || first === '4' || first === '5') return 'north-america';
  if (first === 'W') return 'germany';
  return 'other';
}

export function vinModelYear(value: string): string | null {
  if (!isValidVin(value)) {
    return null;
  }
  const code = value[9];
  return 'ABCDEFGHJKLMNPRSTVWXY123456789'.indexOf(code) >= 0 ? code : null;
}

export function vinMileageBand(miles: number): string {
  if (miles < 0) return 'invalid';
  if (miles <= 50000) return 'low';
  if (miles <= 150000) return 'medium';
  return 'high';
}
