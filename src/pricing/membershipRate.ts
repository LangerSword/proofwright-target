export function memberDiscountPercent(tier: string, years: number): number {
  let base = 0;
  if (tier === 'gold') base = 10;
  else if (tier === 'silver') base = 5;
  if (years >= 5) base += 5;
  if (years >= 10) base += 5;
  return Math.min(base, 25);
}

export function membershipTierLabel(score: number): string {
  if (score >= 90) return 'platinum';
  if (score >= 70) return 'gold';
  if (score >= 40) return 'silver';
  return 'bronze';
}

export function qualifiesForFreeShipping(tier: string, orderCents: number): boolean {
  return orderCents >= 5000 || (tier === 'gold' && orderCents >= 2500);
}

export function renewalDiscountCents(priceCents: number, autoRenew: boolean): number {
  if (priceCents < 0 || (!autoRenew && priceCents > 100000)) {
    return 0;
  }
  return autoRenew ? Math.round(priceCents * 0.9) : priceCents;
}
