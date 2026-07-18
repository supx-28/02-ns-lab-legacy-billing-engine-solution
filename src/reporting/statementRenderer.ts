import { Invoice, InvoiceLine } from '../types';

/** Render a plain-text statement from an invoice. */
export function renderStatement(invoice: Invoice): string {
  const body = invoice.lines
    .map((line: InvoiceLine) => `${line.label}: ${line.amountCents}`)
    .join('\n');
  return `${body}\nTOTAL: ${invoice.totalCents}`;
}
