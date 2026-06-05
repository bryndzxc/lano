import type { Receipt } from '@/types';
import { newId } from '@/utils/id';

import { getDb } from './client';
import * as itemsRepo from './items';

export type CreateReceiptItem = {
  name: string;
  quantity: number;
  price: number;
};

export type CreateReceiptInput = Omit<Receipt, 'id' | 'createdAt' | 'updatedAt'> & {
  items?: CreateReceiptItem[];
};

const UPDATABLE_FIELDS = [
  'imageUri',
  'storeName',
  'purchaseDate',
  'total',
  'currency',
  'rawOcrText',
  'warrantyExpiresAt',
  'returnDeadlineAt',
  'notes',
] as const satisfies ReadonlyArray<keyof CreateReceiptInput>;

export async function list(): Promise<Receipt[]> {
  const db = await getDb();
  return db.getAllAsync<Receipt>(
    'SELECT * FROM receipts ORDER BY purchaseDate DESC, createdAt DESC',
  );
}

export async function getById(id: string): Promise<Receipt | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<Receipt>(
    'SELECT * FROM receipts WHERE id = ?',
    [id],
  );
  return row ?? null;
}

export async function create(input: CreateReceiptInput): Promise<Receipt> {
  const db = await getDb();
  const now = new Date().toISOString();
  const { items = [], ...receiptInput } = input;
  const receipt: Receipt = {
    ...receiptInput,
    id: newId(),
    createdAt: now,
    updatedAt: now,
  };

  await db.withTransactionAsync(async () => {
    await db.runAsync(
      `INSERT INTO receipts (
         id, imageUri, storeName, purchaseDate, total, currency,
         rawOcrText, warrantyExpiresAt, returnDeadlineAt, notes, createdAt, updatedAt
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        receipt.id,
        receipt.imageUri,
        receipt.storeName,
        receipt.purchaseDate,
        receipt.total,
        receipt.currency,
        receipt.rawOcrText,
        receipt.warrantyExpiresAt,
        receipt.returnDeadlineAt,
        receipt.notes,
        receipt.createdAt,
        receipt.updatedAt,
      ],
    );
    if (items.length > 0) {
      await itemsRepo.createBatch(db, receipt.id, items);
    }
  });

  return receipt;
}

export async function update(
  id: string,
  patch: Partial<CreateReceiptInput>,
): Promise<void> {
  const db = await getDb();
  const entries = UPDATABLE_FIELDS.flatMap((field) =>
    field in patch ? [[field, patch[field]] as const] : [],
  );

  const itemsProvided = 'items' in patch;
  if (entries.length === 0 && !itemsProvided) return;

  await db.withTransactionAsync(async () => {
    if (entries.length > 0) {
      const setClauses = entries.map(([f]) => `${f} = ?`).join(', ');
      const values = entries.map(([, v]) => v ?? null);
      const updatedAt = new Date().toISOString();
      await db.runAsync(
        `UPDATE receipts SET ${setClauses}, updatedAt = ? WHERE id = ?`,
        [...values, updatedAt, id],
      );
    } else if (itemsProvided) {
      const updatedAt = new Date().toISOString();
      await db.runAsync(
        'UPDATE receipts SET updatedAt = ? WHERE id = ?',
        [updatedAt, id],
      );
    }

    if (itemsProvided) {
      await itemsRepo.removeForReceipt(db, id);
      const items = patch.items ?? [];
      if (items.length > 0) {
        await itemsRepo.createBatch(db, id, items);
      }
    }
  });
}

export async function remove(id: string): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM receipts WHERE id = ?', [id]);
}

export type SearchRange = {
  from?: string;
  to?: string;
};

export async function search(
  query: string,
  range?: SearchRange,
): Promise<Receipt[]> {
  const db = await getDb();
  const trimmed = query.trim();
  const hasText = trimmed.length > 0;
  const hasRange = !!(range?.from || range?.to);
  if (!hasText && !hasRange) return [];

  const conditions: string[] = [];
  const params: (string | number)[] = [];

  if (hasText) {
    const like = `%${trimmed.replace(/[%_]/g, '\\$&')}%`;
    conditions.push(
      `(r.storeName LIKE ? ESCAPE '\\' OR r.notes LIKE ? ESCAPE '\\' OR i.name LIKE ? ESCAPE '\\')`,
    );
    params.push(like, like, like);
  }
  if (range?.from) {
    conditions.push('r.purchaseDate >= ?');
    params.push(range.from);
  }
  if (range?.to) {
    conditions.push('r.purchaseDate <= ?');
    params.push(range.to);
  }

  const sql = `SELECT DISTINCT r.* FROM receipts r
       LEFT JOIN receipt_items i ON r.id = i.receiptId
     WHERE ${conditions.join(' AND ')}
     ORDER BY r.purchaseDate DESC, r.createdAt DESC`;

  return db.getAllAsync<Receipt>(sql, params);
}
