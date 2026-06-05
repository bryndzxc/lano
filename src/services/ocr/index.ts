import * as FileSystem from 'expo-file-system/legacy';

import * as cache from '@/services/db/cache';
import { sha256 } from '@/utils/hash';

import { extractFromImage, type ExtractedReceipt } from './extract';

export type OcrResult = {
  extracted: ExtractedReceipt;
  fromCache: boolean;
};

export async function runOcrPipeline(imageUri: string): Promise<OcrResult> {
  const base64 = await FileSystem.readAsStringAsync(imageUri, {
    encoding: FileSystem.EncodingType.Base64,
  });

  const imageHash = await sha256(base64);

  const cached = await cache.get(imageHash);
  if (cached) {
    return {
      extracted: cached.extracted as ExtractedReceipt,
      fromCache: true,
    };
  }

  const extracted = await extractFromImage(imageUri);
  await cache.set(imageHash, '', extracted);

  return { extracted, fromCache: false };
}

export type { ExtractedReceipt, ExtractedItem } from './extract';
