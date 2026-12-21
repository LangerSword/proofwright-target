export function installmentCents(totalCents: number, months: number): number[] {
  if (months <= 0) return [];
  const base = Math.floor(totalCents / months);
  const remainder = totalCents - base * months;
  const payments: number[] = [];
  for (let i = 0; i < months; i += 1) {
    payments.push(i === 0 ? base + remainder : base);
  }
  return payments;
}

export function installmentFeeCents(totalCents: number, months: number, feeBps: number): number {
  if (months <= 1) {
    return 0;
  }
  return Math.round((totalCents * feeBps) / 10000);
}

export function installmentPlanLabel(months: number): string {
  if (months <= 0) return 'none';
  if (months <= 3) return 'short';
  if (months <= 12) return 'standard';
  return 'extended';
}

export function isInstallmentPlanValid(totalCents: number, months: number): boolean {
  return totalCents >= 5000 && months >= 2 && months <= 24;
}
