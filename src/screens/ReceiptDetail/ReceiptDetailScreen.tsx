import { useCallback, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useFocusEffect, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import Feather from '@expo/vector-icons/Feather';

import { ItemsList } from '@/components/ItemsList';
import { StoreBadge } from '@/components/StoreBadge';
import * as itemsRepo from '@/services/db/items';
import { useReceiptsStore } from '@/stores/receiptsStore';
import { lightColors, radius, spacing, typography } from '@/theme';
import type { Receipt, ReceiptItem } from '@/types';
import {
  clampProgress,
  formatDate,
  formatRemainingDays,
} from '@/utils/date';
import { formatMoney } from '@/utils/money';

type Props = {
  receiptId: string;
};

export function ReceiptDetailScreen({ receiptId }: Props) {
  const router = useRouter();
  const receipt = useReceiptsStore((s) =>
    s.receipts.find((r) => r.id === receiptId),
  );
  const remove = useReceiptsStore((s) => s.remove);
  const [items, setItems] = useState<ReceiptItem[]>([]);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      itemsRepo.listForReceipt(receiptId).then((rows) => {
        if (!cancelled) setItems(rows);
      });
      return () => {
        cancelled = true;
      };
    }, [receiptId]),
  );

  const handleDelete = () => {
    Alert.alert(
      'Delete receipt?',
      'This will permanently remove this receipt from your vault.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await remove(receiptId);
            router.back();
          },
        },
      ],
    );
  };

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

  const hasProtection = !!(receipt.warrantyExpiresAt || receipt.returnDeadlineAt);
  const hasNotes = receipt.notes.trim().length > 0;

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable
              onPress={() => router.push(`/receipt/${receipt.id}/edit`)}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Edit receipt"
              style={({ pressed }) => [
                styles.headerEditBtn,
                pressed && styles.headerEditBtnPressed,
              ]}
            >
              <Feather name="edit-3" size={18} color={lightColors.text} />
              <Text style={styles.headerEditLabel}>Edit</Text>
            </Pressable>
          ),
        }}
      />
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* HERO */}
        <View style={styles.hero}>
          <View style={styles.heroRow}>
            <StoreBadge storeName={receipt.storeName} size={48} />
            <View style={styles.heroText}>
              <Text style={styles.heroTitle} numberOfLines={2}>
                {receipt.storeName || 'Untitled receipt'}
              </Text>
              <Text style={styles.heroSub}>
                Purchased {formatDate(receipt.purchaseDate)}
              </Text>
            </View>
          </View>
        </View>

        {/* TOTAL */}
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalAmount}>
            {formatMoney(receipt.total, receipt.currency)}
          </Text>
        </View>

        {/* IMAGE */}
        {receipt.imageUri ? (
          <View style={styles.imageCard}>
            <Image
              source={{ uri: receipt.imageUri }}
              style={styles.image}
              contentFit="cover"
            />
          </View>
        ) : null}

        {/* PROTECTION */}
        {hasProtection ? (
          <View style={styles.section}>
            <Text style={styles.sectionEyebrow}>Protection</Text>
            {receipt.warrantyExpiresAt ? (
              <WarrantyCard
                purchaseDate={receipt.purchaseDate}
                warrantyExpiresAt={receipt.warrantyExpiresAt}
              />
            ) : null}
            {receipt.returnDeadlineAt ? (
              <ReturnCard returnDeadlineAt={receipt.returnDeadlineAt} />
            ) : null}
          </View>
        ) : null}

        {/* ITEMS */}
        {items.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionEyebrow}>Items</Text>
            <ItemsList items={items} currency={receipt.currency} showTotal />
          </View>
        ) : null}

        {/* NOTES */}
        {hasNotes ? (
          <View style={styles.section}>
            <Text style={styles.sectionEyebrow}>Notes</Text>
            <View style={styles.notesCard}>
              <Text style={styles.notesText}>{receipt.notes}</Text>
            </View>
          </View>
        ) : null}

        {/* ACTIONS */}
        <View style={styles.actions}>
          <Pressable
            style={({ pressed }) => [
              styles.deleteButton,
              pressed && styles.deleteButtonPressed,
            ]}
            onPress={handleDelete}
            accessibilityRole="button"
            accessibilityLabel="Delete receipt"
          >
            <Feather name="trash-2" size={18} color={lightColors.danger} />
            <Text style={styles.deleteLabel}>Delete receipt</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function WarrantyCard({
  purchaseDate,
  warrantyExpiresAt,
}: {
  purchaseDate: string;
  warrantyExpiresAt: string;
}) {
  const progress = clampProgress(purchaseDate, warrantyExpiresAt);
  const remaining = formatRemainingDays(warrantyExpiresAt);

  return (
    <View style={protStyles.card}>
      <View style={protStyles.row}>
        <View
          style={[
            protStyles.iconWrap,
            { backgroundColor: lightColors.successSoft },
          ]}
        >
          <Feather name="shield" size={22} color={lightColors.success} />
        </View>
        <View style={protStyles.body}>
          <Text style={protStyles.eyebrow}>Warranty</Text>
          <Text style={protStyles.title}>
            Until {formatDate(warrantyExpiresAt)}
          </Text>
          <Text style={protStyles.sub}>{remaining}</Text>
        </View>
      </View>
      <View style={protStyles.progressTrack}>
        <View
          style={[
            protStyles.progressFill,
            {
              width: `${Math.round(progress * 100)}%`,
              backgroundColor: lightColors.success,
            },
          ]}
        />
      </View>
      <View style={protStyles.progressLabels}>
        <Text style={protStyles.progressLabel}>
          {formatDate(purchaseDate)}
        </Text>
        <Text style={protStyles.progressLabel}>
          {formatDate(warrantyExpiresAt)}
        </Text>
      </View>
    </View>
  );
}

function ReturnCard({ returnDeadlineAt }: { returnDeadlineAt: string }) {
  const remaining = formatRemainingDays(returnDeadlineAt);

  return (
    <View style={protStyles.card}>
      <View style={protStyles.row}>
        <View
          style={[
            protStyles.iconWrap,
            { backgroundColor: lightColors.warningSoft },
          ]}
        >
          <Feather name="clock" size={22} color={lightColors.warning} />
        </View>
        <View style={protStyles.body}>
          <Text style={protStyles.eyebrow}>Return window</Text>
          <Text style={protStyles.title}>
            Closes {formatDate(returnDeadlineAt)}
          </Text>
          <Text style={protStyles.sub}>{remaining}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightColors.background,
  },
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxxl,
    gap: spacing.lg,
  },
  hero: {
    paddingHorizontal: spacing.xs,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  heroText: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '600',
    letterSpacing: -0.3,
    lineHeight: 28,
    color: lightColors.text,
  },
  heroSub: {
    ...typography.caption,
    color: lightColors.textDim,
  },
  totalCard: {
    backgroundColor: lightColors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: lightColors.border,
    padding: spacing.lg,
    gap: spacing.xs,
  },
  totalLabel: {
    ...typography.label,
    color: lightColors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  totalAmount: {
    ...typography.display,
    color: lightColors.text,
  },
  imageCard: {
    aspectRatio: 0.74,
    maxHeight: 280,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 240,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: lightColors.surface,
    borderWidth: 1,
    borderColor: lightColors.border,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  section: {
    gap: spacing.sm,
  },
  sectionEyebrow: {
    ...typography.label,
    color: lightColors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    paddingHorizontal: spacing.xs,
  },
  notesCard: {
    backgroundColor: lightColors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: lightColors.border,
    padding: spacing.lg,
  },
  notesText: {
    ...typography.body,
    color: lightColors.text,
  },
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
  actions: {
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  headerEditBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    marginRight: spacing.xs,
  },
  headerEditBtnPressed: {
    opacity: 0.55,
  },
  headerEditLabel: {
    ...typography.bodyStrong,
    color: lightColors.text,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md + 2,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: lightColors.danger,
    backgroundColor: 'transparent',
  },
  deleteButtonPressed: {
    backgroundColor: 'rgba(181,58,58,0.06)',
  },
  deleteLabel: {
    ...typography.bodyStrong,
    color: lightColors.danger,
  },
});

const protStyles = StyleSheet.create({
  card: {
    backgroundColor: lightColors.surfaceHigh,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: lightColors.border,
    padding: spacing.lg,
    gap: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.sm + 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    gap: 3,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    color: lightColors.textDim,
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
    color: lightColors.text,
    letterSpacing: -0.2,
    marginTop: 2,
  },
  sub: {
    ...typography.caption,
    color: lightColors.textDim,
    marginTop: 2,
  },
  progressTrack: {
    height: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(26,31,46,0.06)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: {
    fontSize: 11,
    color: lightColors.textDim,
  },
});
