export function shippingLabel(express: boolean): string {
  return express ? 'Express' : 'Standard';
}

export function shippingCents(orderCents: number, express = false): number {
  if (orderCents < 0) throw new RangeError('orderCents must be >= 0');
  let base = 599;
  if (orderCents >= 5000) base = 0;
  else if (orderCents >= 2000) base = 299;
  if (express) base += 999;
  return base;
}
