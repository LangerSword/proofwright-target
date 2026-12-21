export function taxCents(amountCents: number, rateBps: number): number {
  return Math.round((amountCents * rateBps) / 10_000);
}

export function taxInclusiveCents(grossCents: number, rateBps: number): number {
  if (rateBps <= 0) return grossCents;
  if (rateBps >= 10_000) throw new RangeError('rate must be below 100%');
  return Math.round((grossCents * rateBps) / (10_000 + rateBps));
}

export function taxBreakdown(grossCents: number, rateBps: number): { netCents: number; taxCents: number } {
  const tax = taxInclusiveCents(grossCents, rateBps);
  const net = grossCents - tax;
  return { netCents: net, taxCents: tax };
}

export function withTaxCents(netCents: number, rateBps: number): number {
  return netCents + taxCents(netCents, rateBps);
}

export function effectiveRateBps(netCents: number, taxCents: number): number {
  if (netCents <= 0) return 0;
  return Math.round((taxCents / netCents) * 10_000);
}
