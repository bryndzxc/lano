import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Feather from '@expo/vector-icons/Feather';

import { lightColors, radius, spacing, typography } from '@/theme';
import { newId } from '@/utils/id';

export type ItemFormRow = {
  id: string;
  name: string;
  quantity: string;
  price: string;
};

export function makeEmptyItemRow(): ItemFormRow {
  return { id: newId(), name: '', quantity: '1', price: '' };
}

export function itemsToRows(
  items: { name: string; quantity: number; price: number }[],
): ItemFormRow[] {
  return items.map((item) => ({
    id: newId(),
    name: item.name,
    quantity: String(item.quantity ?? 1),
    price: item.price > 0 ? String(item.price) : '',
  }));
}

export function rowsToItems(
  rows: ItemFormRow[],
): { name: string; quantity: number; price: number }[] {
  return rows
    .map((row) => ({
      name: row.name.trim(),
      quantity: parseNumeric(row.quantity, 1),
      price: parseNumeric(row.price, 0),
    }))
    .filter((item) => item.name.length > 0);
}

function parseNumeric(value: string, fallback: number): number {
  const parsed = parseFloat(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
}

type Props = {
  items: ItemFormRow[];
  onChange: (items: ItemFormRow[]) => void;
};

export function ItemsEditor({ items, onChange }: Props) {
  const update = (id: string, patch: Partial<ItemFormRow>) => {
    onChange(items.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  };

  const remove = (id: string) => {
    onChange(items.filter((i) => i.id !== id));
  };

  const add = () => {
    onChange([...items, makeEmptyItemRow()]);
  };

  return (
    <View style={styles.container}>
      {items.map((item, i) => (
        <View
          key={item.id}
          style={[styles.row, i > 0 ? styles.rowDivider : null]}
        >
          <TextInput
            value={item.name}
            onChangeText={(v) => update(item.id, { name: v })}
            placeholder="Item name"
            placeholderTextColor={lightColors.textDim}
            style={styles.nameInput}
          />
          <TextInput
            value={item.quantity}
            onChangeText={(v) => update(item.id, { quantity: v })}
            placeholder="1"
            placeholderTextColor={lightColors.textDim}
            keyboardType="decimal-pad"
            style={styles.qtyInput}
          />
          <TextInput
            value={item.price}
            onChangeText={(v) => update(item.id, { price: v })}
            placeholder="0.00"
            placeholderTextColor={lightColors.textDim}
            keyboardType="decimal-pad"
            style={styles.priceInput}
          />
          <Pressable
            onPress={() => remove(item.id)}
            style={styles.removeBtn}
            hitSlop={6}
            accessibilityLabel="Remove item"
            accessibilityRole="button"
          >
            <Feather name="x" size={16} color={lightColors.textDim} />
          </Pressable>
        </View>
      ))}

      <Pressable
        onPress={add}
        style={[
          styles.addRow,
          items.length > 0 ? styles.addRowDivider : null,
        ]}
        accessibilityLabel="Add item"
        accessibilityRole="button"
      >
        <Feather name="plus" size={16} color={lightColors.textMuted} />
        <Text style={styles.addLabel}>Add item</Text>
      </Pressable>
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
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: lightColors.border,
  },
  nameInput: {
    flex: 1,
    ...typography.body,
    color: lightColors.text,
    paddingVertical: spacing.sm,
  },
  qtyInput: {
    width: 44,
    ...typography.body,
    color: lightColors.text,
    textAlign: 'center',
    paddingVertical: spacing.sm,
  },
  priceInput: {
    width: 80,
    ...typography.body,
    color: lightColors.text,
    textAlign: 'right',
    paddingVertical: spacing.sm,
  },
  removeBtn: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  addRowDivider: {
    borderTopWidth: 1,
    borderTopColor: lightColors.border,
  },
  addLabel: {
    ...typography.caption,
    fontWeight: '600',
    color: lightColors.textMuted,
  },
});
