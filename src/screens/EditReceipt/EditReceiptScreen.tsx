import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { ReceiptForm, receiptToFormValues } from '@/components/ReceiptForm';
import * as itemsRepo from '@/services/db/items';
import type { CreateReceiptInput } from '@/services/db/receipts';
import { useReceiptsStore } from '@/stores/receiptsStore';
import { lightColors, spacing, typography } from '@/theme';
import type { ReceiptItem } from '@/types';

type Props = {
  receiptId: string;
};

export function EditReceiptScreen({ receiptId }: Props) {
  const router = useRouter();
  const receipt = useReceiptsStore((s) =>
    s.receipts.find((r) => r.id === receiptId),
  );
  const update = useReceiptsStore((s) => s.update);
  const [items, setItems] = useState<ReceiptItem[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    itemsRepo.listForReceipt(receiptId).then((rows) => {
      if (!cancelled) setItems(rows);
    });
    return () => {
      cancelled = true;
    };
  }, [receiptId]);

  if (!receipt) {
    return (
      <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
        <View style={styles.notFound}>
          <Text style={styles.notFoundTitle}>Receipt not found</Text>
          <Text style={styles.notFoundBody}>
            It may have been deleted, or the link is stale.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (items === null) {
    return (
      <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']} />
    );
  }

  const handleSubmit = async (values: CreateReceiptInput) => {
    await update(receiptId, values);
    router.back();
  };

  return (
    <ReceiptForm
      submitLabel="Save changes"
      onSubmit={handleSubmit}
      initialValues={receiptToFormValues(receipt)}
      initialItems={items}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: lightColors.background },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  notFoundTitle: {
    ...typography.h2,
    color: lightColors.text,
  },
  notFoundBody: {
    ...typography.body,
    color: lightColors.textMuted,
    textAlign: 'center',
  },
});
