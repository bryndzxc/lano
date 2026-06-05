import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { ReceiptForm } from '@/components/ReceiptForm';
import type { CreateReceiptInput } from '@/services/db/receipts';
import {
  DAILY_SCAN_LIMIT,
  getScansToday,
  incrementScansToday,
} from '@/services/db/settings';
import {
  runOcrPipeline,
  type ExtractedReceipt,
} from '@/services/ocr';
import { useReceiptsStore } from '@/stores/receiptsStore';
import { lightColors, radius, spacing, typography } from '@/theme';
import { addDays, addMonths } from '@/utils/date';

type NoticeKind = 'limit' | 'error' | null;

export function AddReceiptScreen() {
  const router = useRouter();
  const add = useReceiptsStore((s) => s.add);
  const { imageUri } = useLocalSearchParams<{ imageUri?: string }>();

  const [extracted, setExtracted] = useState<ExtractedReceipt | null>(null);
  const [ready, setReady] = useState(!imageUri);
  const [notice, setNotice] = useState<NoticeKind>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const runOcr = useCallback(async () => {
    if (!imageUri) return;

    setReady(false);
    setNotice(null);
    setErrorMessage(null);

    const used = await getScansToday();
    if (used >= DAILY_SCAN_LIMIT) {
      setNotice('limit');
      setReady(true);
      return;
    }

    try {
      const result = await runOcrPipeline(imageUri);
      setExtracted(result.extracted);
      if (!result.fromCache) {
        await incrementScansToday();
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Extraction failed';
      console.warn('[OCR pipeline failed]', message, err);
      setErrorMessage(message);
      setNotice('error');
    } finally {
      setReady(true);
    }
  }, [imageUri]);

  useEffect(() => {
    if (!imageUri) return;
    runOcr();
  }, [imageUri, runOcr]);

  const handleSubmit = async (values: CreateReceiptInput) => {
    await add(values);
    router.back();
  };

  if (!ready) {
    return <ProcessingState imageUri={imageUri} />;
  }

  const initialValues = buildInitialValues(imageUri, extracted);

  return (
    <ReceiptForm
      submitLabel="Save receipt"
      onSubmit={handleSubmit}
      initialValues={initialValues}
      initialItems={extracted?.items ?? []}
      noticeMessage={buildNoticeMessage(notice, errorMessage)}
      noticeAction={
        notice === 'error'
          ? { label: 'Retry scan', onPress: runOcr }
          : null
      }
    />
  );
}

function buildNoticeMessage(
  notice: NoticeKind,
  errorMessage: string | null,
): string | null {
  if (notice === 'limit') {
    return `Daily scan limit reached (${DAILY_SCAN_LIMIT}/${DAILY_SCAN_LIMIT}). Enter the receipt manually below, or come back tomorrow.`;
  }
  if (notice === 'error') {
    return __DEV__ && errorMessage
      ? `Auto-fill failed — ${errorMessage}`
      : 'We couldn’t auto-fill from the photo. Try again or fill in manually.';
  }
  return null;
}

function buildInitialValues(
  imageUri: string | undefined,
  extracted: ExtractedReceipt | null,
) {
  if (!imageUri && !extracted) return undefined;
  const values: Record<string, string> = {};
  if (imageUri) values.imageUri = imageUri;
  if (extracted) {
    const warrantyDate =
      extracted.warrantyExpiresAt ??
      (extracted.purchaseDate && extracted.warrantyMonths != null
        ? addMonths(extracted.purchaseDate, extracted.warrantyMonths)
        : null);
    if (warrantyDate) values.warrantyExpiresAt = warrantyDate;

    const returnDate =
      extracted.returnDeadlineAt ??
      (extracted.purchaseDate && extracted.returnDays != null
        ? addDays(extracted.purchaseDate, extracted.returnDays)
        : null);
    if (returnDate) values.returnDeadlineAt = returnDate;
    if (extracted.storeName) values.storeName = extracted.storeName;
    if (extracted.purchaseDate) values.purchaseDate = extracted.purchaseDate;
    if (extracted.total != null) values.total = String(extracted.total);
    if (extracted.currency) values.currency = extracted.currency;
  }
  return values;
}

function ProcessingState({ imageUri }: { imageUri?: string }) {
  return (
    <SafeAreaView style={styles.processingContainer} edges={['left', 'right', 'bottom']}>
      <View style={styles.processingBody}>
        {imageUri ? (
          <View style={styles.imagePreview}>
            <Image source={{ uri: imageUri }} style={styles.image} contentFit="cover" />
          </View>
        ) : null}
        <ActivityIndicator color={lightColors.text} size="large" />
        <Text style={styles.processingTitle}>Reading your receipt…</Text>
        <Text style={styles.processingBodyText}>
          Extracting store, date, items, and total. This usually takes a few seconds.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  processingContainer: {
    flex: 1,
    backgroundColor: lightColors.background,
  },
  processingBody: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },
  imagePreview: {
    aspectRatio: 0.74,
    width: 160,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: lightColors.surface,
    borderWidth: 1,
    borderColor: lightColors.border,
    marginBottom: spacing.lg,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  processingTitle: {
    ...typography.h2,
    color: lightColors.text,
    marginTop: spacing.sm,
  },
  processingBodyText: {
    ...typography.body,
    color: lightColors.textMuted,
    textAlign: 'center',
    maxWidth: 280,
  },
});
