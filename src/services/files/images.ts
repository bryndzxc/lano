import * as FileSystem from 'expo-file-system/legacy';
import * as ImageManipulator from 'expo-image-manipulator';

import { newId } from '@/utils/id';

const RECEIPTS_DIR = `${FileSystem.documentDirectory}receipts/`;

const TARGET_WIDTH = 1200;
const COMPRESSION = 0.8;

async function ensureDir(): Promise<void> {
  const info = await FileSystem.getInfoAsync(RECEIPTS_DIR);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(RECEIPTS_DIR, { intermediates: true });
  }
}

export async function saveCapturedImage(sourceUri: string): Promise<string> {
  await ensureDir();

  const manipulated = await ImageManipulator.manipulateAsync(
    sourceUri,
    [{ resize: { width: TARGET_WIDTH } }],
    { compress: COMPRESSION, format: ImageManipulator.SaveFormat.JPEG },
  );

  const destUri = `${RECEIPTS_DIR}${newId()}.jpg`;
  await FileSystem.moveAsync({ from: manipulated.uri, to: destUri });
  return destUri;
}

export async function deleteImage(uri: string): Promise<void> {
  if (!uri || !uri.startsWith(RECEIPTS_DIR)) return;
  try {
    await FileSystem.deleteAsync(uri, { idempotent: true });
  } catch {
    // Best-effort cleanup; orphaned files are harmless.
  }
}
