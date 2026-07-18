import { Statement, StatementLine } from '../types';

/** Render a plain-text statement from an invoice. */
export function renderStatement(invoice: Statement): string {
  const body = invoice.lines
    .map((line: StatementLine) => `${line.label}: ${line.amount}`)
    .join('\n');
  return `${body}\nTOTAL: ${invoice.totalCents}`;
}
