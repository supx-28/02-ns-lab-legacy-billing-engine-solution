export type Cents = number;

export interface Plan {
  id: string;
  name: string;
  monthlyCents: Cents;
}

export interface UsageRecord {
  subscriptionId: string;
  units: number;
}

export interface BillingPeriod {
  start: string;      // ISO
  end: string;        // ISO
  changeDate: string; // ISO — when the plan changed mid-period
}

export interface InvoiceLine {
  label: string;
  amountCents: Cents;
}

export interface Invoice {
  lines: InvoiceLine[];
  subtotalCents: Cents;
  discountCents: Cents;
  taxCents: Cents;
  totalCents: Cents;
}
