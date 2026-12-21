export interface InvoiceInput { subtotalCents: number; taxBps: number; discountPercent: number; }

export function invoiceTotalCents(input: InvoiceInput): number {
  const discounted = Math.round(input.subtotalCents * (1 - input.discountPercent / 100));
  const tax = Math.round((discounted * input.taxBps) / 10000);
  return discounted + tax;
}

export function invoiceDiscountCents(input: InvoiceInput): number {
  return Math.round((input.subtotalCents * input.discountPercent) / 100);
}

export function invoiceBand(totalCents: number): string {
  if (totalCents < 0) return 'credit';
  if (totalCents < 5000) return 'small';
  if (totalCents <= 50000) return 'medium';
  return 'large';
}

export function isInvoicePayable(input: InvoiceInput): boolean {
  return input.subtotalCents > 0 && input.discountPercent <= 100 && input.taxBps >= 0;
}

export function invoiceReminderDays(dueDays: number): number {
  if (dueDays <= 0) {
    return 0;
  }
  return dueDays <= 7 ? 1 : 3;
}
