import * as Notifications from 'expo-notifications';

import { useSettingsStore } from '@/stores/settingsStore';
import type { Receipt } from '@/types';

type ReminderKind = 'warranty' | 'return';

const WARRANTY_OFFSETS_DAYS = [14, 3, 0];
const RETURN_OFFSETS_DAYS = [3, 0];
const REMINDER_HOUR = 9;

export async function ensurePermissions(): Promise<boolean> {
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}

function buildFireDate(deadlineIso: string, daysBefore: number): Date | null {
  const deadline = new Date(deadlineIso);
  if (Number.isNaN(deadline.getTime())) return null;
  const fireAt = new Date(deadline);
  fireAt.setDate(fireAt.getDate() - daysBefore);
  fireAt.setHours(REMINDER_HOUR, 0, 0, 0);
  return fireAt > new Date() ? fireAt : null;
}

function reminderTitle(kind: ReminderKind, daysBefore: number): string {
  const noun = kind === 'warranty' ? 'Warranty' : 'Return window';
  if (daysBefore === 0) {
    return kind === 'warranty' ? 'Warranty expires today' : 'Return window closes today';
  }
  const verb = kind === 'warranty' ? 'expires' : 'closes';
  const unit = daysBefore === 1 ? 'day' : 'days';
  return `${noun} ${verb} in ${daysBefore} ${unit}`;
}

async function scheduleReminder(
  receipt: Receipt,
  kind: ReminderKind,
  fireAt: Date,
  daysBefore: number,
): Promise<void> {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: reminderTitle(kind, daysBefore),
      body: `${receipt.storeName || 'Receipt'} — tap to view`,
      data: { receiptId: receipt.id, kind, daysBefore },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: fireAt,
    },
  });
}

export async function cancelForReceipt(receiptId: string): Promise<void> {
  const all = await Notifications.getAllScheduledNotificationsAsync();
  const targets = all.filter(
    (n) =>
      (n.content?.data as { receiptId?: string } | undefined)?.receiptId === receiptId,
  );
  await Promise.all(
    targets.map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier)),
  );
}

export async function cancelAllScheduled(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}

export async function scheduleForReceipt(receipt: Receipt): Promise<void> {
  await cancelForReceipt(receipt.id);

  if (!useSettingsStore.getState().notificationsEnabled) return;
  if (!receipt.warrantyExpiresAt && !receipt.returnDeadlineAt) return;

  const granted = await ensurePermissions();
  if (!granted) return;

  if (receipt.warrantyExpiresAt) {
    for (const days of WARRANTY_OFFSETS_DAYS) {
      const fireAt = buildFireDate(receipt.warrantyExpiresAt, days);
      if (fireAt) await scheduleReminder(receipt, 'warranty', fireAt, days);
    }
  }
  if (receipt.returnDeadlineAt) {
    for (const days of RETURN_OFFSETS_DAYS) {
      const fireAt = buildFireDate(receipt.returnDeadlineAt, days);
      if (fireAt) await scheduleReminder(receipt, 'return', fireAt, days);
    }
  }
}
