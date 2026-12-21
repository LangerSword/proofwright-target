export function stackCouponsCents(subtotalCents: number, percents: number[]): number {
  let total = subtotalCents;
  for (const percent of percents) {
    if (percent > 0 && percent <= 100) {
      total = Math.round(total * (1 - percent / 100));
    }
  }
  return total;
}

export function bestCouponPercent(percents: number[]): number {
  let best = 0;
  for (const percent of percents) {
    if (percent <= 100 && percent > best) best = percent;
  }
  return best;
}

export function couponIsStackable(percent: number, count: number): boolean {
  return percent > 0 && percent <= 50 && count <= 3;
}

export function fixedCouponCents(subtotalCents: number, offCents: number): number {
  if (offCents < 0) {
    return subtotalCents;
  }
  return Math.max(0, subtotalCents - offCents);
}
