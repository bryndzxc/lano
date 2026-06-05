import { StyleSheet, Text, View } from 'react-native';

import { lightColors, radius, spacing, typography } from '@/theme';
import { formatMoney } from '@/utils/money';

export type ItemsListItem = {
  name: string;
  quantity: number;
  price: number;
};

type Props = {
  items: ItemsListItem[];
  currency: string;
  showTotal?: boolean;
};

export function ItemsList({ items, currency, showTotal }: Props) {
  if (items.length === 0) return null;
  const total = items.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0,
  );

  return (
    <View style={styles.container}>
      {items.map((item, i) => (
        <View
          key={i}
          style={[
            styles.row,
            i < items.length - 1 ? styles.rowDivider : null,
          ]}
        >
          <View style={styles.main}>
            <Text style={styles.name} numberOfLines={1}>
              {item.name}
            </Text>
            {item.quantity > 1 ? (
              <Text style={styles.meta}>×{item.quantity}</Text>
            ) : null}
          </View>
          <Text style={styles.price}>{formatMoney(item.price, currency)}</Text>
        </View>
      ))}
      {showTotal ? (
        <View style={[styles.row, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalAmount}>
            {formatMoney(total, currency)}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightColors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: lightColors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: lightColors.border,
  },
  main: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
  },
  name: {
    ...typography.body,
    color: lightColors.text,
    flexShrink: 1,
  },
  meta: {
    ...typography.caption,
    color: lightColors.textDim,
  },
  price: {
    ...typography.bodyStrong,
    color: lightColors.text,
  },
  totalRow: {
    backgroundColor: 'rgba(26,31,46,0.025)',
    borderTopWidth: 1,
    borderTopColor: lightColors.border,
  },
  totalLabel: {
    ...typography.label,
    color: lightColors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  totalAmount: {
    ...typography.bodyStrong,
    color: lightColors.text,
  },
});
