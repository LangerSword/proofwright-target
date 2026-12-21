export function refundAmountCents(totalCents: number, daysSincePurchase: number): number {
  if (daysSincePurchase <= 7) return totalCents;
  if (daysSincePurchase <= 30) return Math.round(totalCents * 0.5);
  return 0;
}

export function refundWindowLabel(days: number): string {
  if (days <= 7) return 'full';
  if (days <= 30) return 'partial';
  if (days <= 90) return 'store-credit';
  return 'expired';
}

export function isRefundEligible(totalCents: number, daysSincePurchase: number, opened = false): boolean {
  return totalCents > 0 && daysSincePurchase <= 30 && !opened;
}

export function restockingFeeCents(totalCents: number, percent: number): number {
  if (percent < 0 || percent > 100) {
    return 0;
  }
  return Math.round((totalCents * percent) / 100);
}
