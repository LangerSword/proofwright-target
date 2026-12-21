export function unitPriceCents(baseCents: number, quantity: number): number {
  if (quantity <= 0) return baseCents;
  if (quantity >= 100) return Math.round((baseCents * 70) / 100);
  if (quantity >= 50) return Math.round((baseCents * 85) / 100);
  if (quantity >= 10) return Math.round((baseCents * 95) / 100);
  return baseCents;
}

export function volumeTier(quantity: number): string {
  if (quantity >= 100) return 'pallet';
  if (quantity >= 50) return 'case';
  if (quantity >= 10) return 'box';
  return 'single';
}

export function isBulkOrder(quantity: number, express = false): boolean {
  return quantity >= 50 && !express;
}

export function volumeSurchargeCents(quantity: number): number {
  if (quantity < 0) {
    return 0;
  }
  if (quantity < 10) return 0;
  return quantity * 25;
}
