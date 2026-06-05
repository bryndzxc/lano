import type { Receipt } from '@/types';

import { daysBetween, todayISODate } from './date';

export type ReceiptStatus =
  | { kind: 'warranty'; label: string; daysLeft: number }
  | { kind: 'return'; label: string; daysLeft: number }
  | null;

export function computeReceiptStatus(receipt: Receipt): ReceiptStatus {
  const today = todayISODate();

  if (receipt.returnDeadlineAt) {
    const daysLeft = daysBetween(today, receipt.returnDeadlineAt);
    if (daysLeft >= 0 && daysLeft <= 30) {
      return {
        kind: 'return',
        label: daysLeft === 0 ? 'Return ends today' : `Return ends ${daysLeft}d`,
        daysLeft,
      };
    }
  }

  if (receipt.warrantyExpiresAt) {
    const daysLeft = daysBetween(today, receipt.warrantyExpiresAt);
    if (daysLeft > 0) {
      const years = Math.round(daysLeft / 365);
      const months = Math.round(daysLeft / 30);
      const label =
        years >= 1 ? `${years}y warranty` : `${months}mo warranty`;
      return { kind: 'warranty', label, daysLeft };
    }
  }

  return null;
}

export type VaultStats = {
  totalAmount: number;
  receiptCount: number;
  warrantyCount: number;
  expiringCount: number;
};

export function computeVaultStats(receipts: Receipt[]): VaultStats {
  const today = todayISODate();
  let totalAmount = 0;
  let warrantyCount = 0;
  let expiringCount = 0;

  for (const r of receipts) {
    totalAmount += r.total;

    if (r.warrantyExpiresAt) {
      const daysLeft = daysBetween(today, r.warrantyExpiresAt);
      if (daysLeft > 0) warrantyCount += 1;
      if (daysLeft >= 0 && daysLeft <= 7) expiringCount += 1;
    }

    if (r.returnDeadlineAt) {
      const daysLeft = daysBetween(today, r.returnDeadlineAt);
      if (daysLeft >= 0 && daysLeft <= 7) expiringCount += 1;
    }
  }

  return {
    totalAmount,
    receiptCount: receipts.length,
    warrantyCount,
    expiringCount,
  };
}
