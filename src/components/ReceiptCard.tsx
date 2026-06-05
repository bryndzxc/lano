import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';

import { Chip } from '@/components/Chip';
import { ReceiptThumb, pickTint } from '@/components/ReceiptThumb';
import { lightColors, spacing, typography } from '@/theme';
import type { Receipt } from '@/types';
import { formatRelativeDate } from '@/utils/date';
import { formatMoney } from '@/utils/money';
import { computeReceiptStatus } from '@/utils/receipt';

type Props = {
  receipt: Receipt;
};

export function ReceiptCard({ receipt }: Props) {
  const status = computeReceiptStatus(receipt);

  return (
    <Link href={`/receipt/${receipt.id}`} asChild>
      <Pressable
        style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
        accessibilityRole="button"
      >
        <ReceiptThumb tint={pickTint(receipt.id)} />
        <View style={styles.main}>
          <View style={styles.topLine}>
            <Text style={styles.store} numberOfLines={1}>
              {receipt.storeName || 'Untitled receipt'}
            </Text>
            <Text style={styles.amount}>
              {formatMoney(receipt.total, receipt.currency)}
            </Text>
          </View>
          <View style={styles.bottomLine}>
            <Text style={styles.date} numberOfLines={1}>
              {formatRelativeDate(receipt.purchaseDate)}
            </Text>
            {status ? (
              <Chip
                tone={status.kind === 'warranty' ? 'sage' : 'warn'}
                icon={status.kind === 'warranty' ? 'shield' : 'clock'}
                size="sm"
              >
                {status.label}
              </Chip>
            ) : null}
          </View>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md + 2,
    paddingHorizontal: spacing.md + 2,
    paddingVertical: spacing.md + 2,
    backgroundColor: lightColors.surfaceHigh,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: lightColors.border,
    overflow: 'hidden',
    shadowColor: '#1A1F2E',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  rowPressed: {
    backgroundColor: lightColors.surface,
  },
  main: {
    flex: 1,
    minWidth: 0,
    gap: 6,
  },
  topLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: spacing.sm,
  },
  store: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: -0.1,
    color: lightColors.text,
  },
  amount: {
    fontSize: 15,
    fontWeight: '600',
    color: lightColors.text,
  },
  bottomLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  date: {
    ...typography.caption,
    color: lightColors.textDim,
    flexShrink: 1,
  },
});
