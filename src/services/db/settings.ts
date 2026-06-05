import { todayISODate } from '@/utils/date';

import { getDb } from './client';

export const DAILY_SCAN_LIMIT = 20;

export async function getScansToday(): Promise<number> {
  const date = await getSetting('scans_date');
  if (date !== todayISODate()) return 0;
  const raw = await getSetting('scans_count');
  const n = raw ? parseInt(raw, 10) : 0;
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

export async function incrementScansToday(): Promise<number> {
  const next = (await getScansToday()) + 1;
  await setSetting('scans_date', todayISODate());
  await setSetting('scans_count', String(next));
  return next;
}

export async function getSetting(key: string): Promise<string | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<{ value: string }>(
    'SELECT value FROM app_settings WHERE key = ?',
    [key],
  );
  return row?.value ?? null;
}

export async function setSetting(key: string, value: string): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    `INSERT INTO app_settings (key, value) VALUES (?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    [key, value],
  );
}

export async function clearAllReceiptData(): Promise<void> {
  const db = await getDb();
  await db.withTransactionAsync(async () => {
    await db.runAsync('DELETE FROM receipt_items');
    await db.runAsync('DELETE FROM receipts');
    await db.runAsync('DELETE FROM ocr_cache');
  });
}
