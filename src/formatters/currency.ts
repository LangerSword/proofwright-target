export function formatCents(cents: number): string {
  const sign = cents < 0 ? '-' : '';
  const abs = Math.abs(cents);
  const dollars = Math.floor(abs / 100);
  const rest = abs % 100;
  return `${sign}$${dollars}.${String(rest).padStart(2, '0')}`;
}

export function formatCompactCurrency(cents: number, currency = 'USD'): string {
  const abs = Math.abs(cents) / 100;
  const prefix = currency === 'USD' ? '$' : `${currency} `;
  if (abs >= 1_000_000) return `${prefix}${(abs / 1_000_000).toFixed(1)}M`;
  if (abs >= 1_000) return `${prefix}${(abs / 1_000).toFixed(1)}K`;
  return `${prefix}${abs.toFixed(2)}`;
}

export function formatSignedCents(cents: number): string {
  if (cents > 0) return `+${formatCents(cents)}`;
  return formatCents(cents);
}

export function parseDollarInput(input: string): number | null {
  const cleaned = input.replace(/[$,\s]/g, '');
  if (cleaned.length === 0 || !/^-?\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  return Math.round(Number(cleaned) * 100);
}

export function formatBps(rateBps: number): string {
  if (rateBps < 0) return '0%';
  if (rateBps > 10_000) return '100%';
  return `${(rateBps / 100).toFixed(2)}%`;
}
