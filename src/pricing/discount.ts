export function applyPercentOff(cents: number, percent: number): number {
  return Math.round(cents * (1 - percent / 100));
}

export function bestDiscount(cents: number, percents: number[]): number {
  let best = 0;
  for (const percent of percents) {
    const discounted = applyPercentOff(cents, percent);
    if (discounted < best || best === 0) best = discounted;
  }
  return best;
}

export function isDiscountValid(percent: number): boolean {
  return percent > 0 && percent <= 100;
}

export function bulkDiscountPercent(quantity: number): number {
  if (quantity >= 100) return 25;
  if (quantity >= 50) return 15;
  if (quantity >= 10) return 5;
  return 0;
}
