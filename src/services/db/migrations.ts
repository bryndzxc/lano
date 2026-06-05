import type { SQLiteDatabase } from 'expo-sqlite';

type Migration = {
  version: number;
  up: string;
};

const migrations: Migration[] = [
  {
    version: 1,
    up: `
      CREATE TABLE IF NOT EXISTS receipts (
        id TEXT PRIMARY KEY NOT NULL,
        imageUri TEXT NOT NULL DEFAULT '',
        storeName TEXT NOT NULL DEFAULT '',
        purchaseDate TEXT NOT NULL,
        total REAL NOT NULL DEFAULT 0,
        currency TEXT NOT NULL DEFAULT 'PHP',
        rawOcrText TEXT NOT NULL DEFAULT '',
        warrantyExpiresAt TEXT,
        returnDeadlineAt TEXT,
        notes TEXT NOT NULL DEFAULT '',
        createdAt TEXT NOT NULL,
        updatedAt TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_receipts_purchaseDate ON receipts(purchaseDate);
      CREATE INDEX IF NOT EXISTS idx_receipts_storeName ON receipts(storeName);

      CREATE TABLE IF NOT EXISTS receipt_items (
        id TEXT PRIMARY KEY NOT NULL,
        receiptId TEXT NOT NULL,
        name TEXT NOT NULL DEFAULT '',
        quantity REAL NOT NULL DEFAULT 1,
        price REAL NOT NULL DEFAULT 0,
        FOREIGN KEY (receiptId) REFERENCES receipts(id) ON DELETE CASCADE
      );

      CREATE INDEX IF NOT EXISTS idx_receipt_items_name ON receipt_items(name);
      CREATE INDEX IF NOT EXISTS idx_receipt_items_receiptId ON receipt_items(receiptId);
    `,
  },
  {
    version: 2,
    up: `
      CREATE TABLE IF NOT EXISTS ocr_cache (
        imageHash TEXT PRIMARY KEY NOT NULL,
        rawText TEXT NOT NULL,
        extracted TEXT NOT NULL,
        createdAt TEXT NOT NULL
      );
    `,
  },
  {
    version: 3,
    up: `
      CREATE TABLE IF NOT EXISTS app_settings (
        key TEXT PRIMARY KEY NOT NULL,
        value TEXT NOT NULL
      );
    `,
  },
];

export async function runMigrations(db: SQLiteDatabase): Promise<void> {
  const result = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  const current = result?.user_version ?? 0;

  for (const migration of migrations) {
    if (migration.version > current) {
      await db.execAsync(migration.up);
      await db.execAsync(`PRAGMA user_version = ${migration.version}`);
    }
  }
}
