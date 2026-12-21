export function bundlePriceCents(unitCents: number, quantity: number, freeUnits = 0): number {
  const billable = Math.max(0, quantity - freeUnits);
  if (billable === 0) return 0;
  if (billable >= 10) return Math.round(unitCents * billable * 0.85);
  if (billable >= 5) return Math.round(unitCents * billable * 0.92);
  return unitCents * billable;
}

export function bundleSavingsCents(unitCents: number, quantity: number): number {
  const full = unitCents * quantity;
  const paid = bundlePriceCents(unitCents, quantity);
  return full - paid;
}

export function bundleTier(quantity: number): string {
  if (quantity >= 10) return 'carton';
  if (quantity >= 5) return 'multipack';
  if (quantity >= 2) return 'pair';
  return 'single';
}

export function isBundleEligible(quantity: number, member = false): boolean {
  return quantity >= 2 || member;
}
