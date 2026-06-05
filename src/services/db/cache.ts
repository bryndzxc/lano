import { getDb } from './client';

export type CachedExtraction = {
  rawText: string;
  extracted: unknown;
};

export async function get(imageHash: string): Promise<CachedExtraction | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<{ rawText: string; extracted: string }>(
    'SELECT rawText, extracted FROM ocr_cache WHERE imageHash = ?',
    [imageHash],
  );
  if (!row) return null;
  try {
    return { rawText: row.rawText, extracted: JSON.parse(row.extracted) };
  } catch {
    return null;
  }
}

export async function set(
  imageHash: string,
  rawText: string,
  extracted: unknown,
): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    `INSERT OR REPLACE INTO ocr_cache (imageHash, rawText, extracted, createdAt)
     VALUES (?, ?, ?, ?)`,
    [imageHash, rawText, JSON.stringify(extracted), new Date().toISOString()],
  );
}
