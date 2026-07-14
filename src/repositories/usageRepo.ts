import { UsageRecord } from '../types';

const records: UsageRecord[] = [];

function tick(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

export const usageRepo = {
  async seed(items: UsageRecord[]): Promise<void> {
    records.length = 0;
    records.push(...items);
  },
  async forSubscription(subscriptionId: string): Promise<UsageRecord[]> {
    await tick();
    return records.filter((r) => r.subscriptionId === subscriptionId);
  },
};
