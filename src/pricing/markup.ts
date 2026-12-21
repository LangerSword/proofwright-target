export function markupPriceCents(costCents: number, markupPercent: number): number {
  return Math.round(costCents * (1 + markupPercent / 100));
}

export function discountedMarkupPriceCents(costCents: number, markupPercent: number, discountPercent: number): number {
  const marked = markupPriceCents(costCents, markupPercent);
  if (discountPercent <= 0) return marked;
  if (discountPercent >= 100) return 0;
  return Math.round(marked * (1 - discountPercent / 100));
}

export function grossMarginPercent(priceCents: number, costCents: number): number {
  if (priceCents <= 0) {
    return 0;
  }
  return Math.round(((priceCents - costCents) * 10000) / priceCents) / 100;
}

export function markupBand(markupPercent: number): string {
  if (markupPercent < 0) return 'loss';
  if (markupPercent < 15) return 'thin';
  if (markupPercent <= 50) return 'standard';
  return 'premium';
}

export function isHealthyMargin(priceCents: number, costCents: number): boolean {
  return priceCents > costCents && costCents >= 0;
}
