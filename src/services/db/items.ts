import type { SQLiteDatabase } from 'expo-sqlite';

import type { ReceiptItem } from '@/types';
import { newId } from '@/utils/id';

import { getDb } from './client';

export type CreateReceiptItemInput = Omit<ReceiptItem, 'id'>;

export async function listForReceipt(receiptId: string): Promise<ReceiptItem[]> {
  const db = await getDb();
  return db.getAllAsync<ReceiptItem>(
    'SELECT * FROM receipt_items WHERE receiptId = ? ORDER BY rowid ASC',
    [receiptId],
  );
}

export async function createBatch(
  db: SQLiteDatabase,
  receiptId: string,
  items: Omit<CreateReceiptItemInput, 'receiptId'>[],
): Promise<void> {
  for (const item of items) {
    await db.runAsync(
      `INSERT INTO receipt_items (id, receiptId, name, quantity, price)
       VALUES (?, ?, ?, ?, ?)`,
      [newId(), receiptId, item.name, item.quantity, item.price],
    );
  }
}

export async function removeForReceipt(
  db: SQLiteDatabase,
  receiptId: string,
): Promise<void> {
  await db.runAsync('DELETE FROM receipt_items WHERE receiptId = ?', [receiptId]);
}
