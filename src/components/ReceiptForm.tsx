import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type KeyboardTypeOptions,
  type TextInputProps,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';

import { DateField } from '@/components/DateField';
import {
  ItemsEditor,
  itemsToRows,
  rowsToItems,
  type ItemFormRow,
} from '@/components/ItemsEditor';
import type { CreateReceiptInput } from '@/services/db/receipts';
import { useSettingsStore } from '@/stores/settingsStore';
import { lightColors, radius, spacing, typography } from '@/theme';
import type { Receipt } from '@/types';
import { addMonths, todayISODate } from '@/utils/date';

type FormState = {
  imageUri: string;
  storeName: string;
  purchaseDate: string;
  total: string;
  currency: string;
  warrantyExpiresAt: string;
  returnDeadlineAt: string;
  notes: string;
};

type NoticeAction = {
  label: string;
  onPress: () => void;
};

type Props = {
  initialValues?: Partial<FormState>;
  initialItems?: { name: string; quantity: number; price: number }[];
  submitLabel: string;
  onSubmit: (values: CreateReceiptInput) => Promise<void>;
  noticeMessage?: string | null;
  noticeAction?: NoticeAction | null;
};

export function receiptToFormValues(receipt: Receipt): Partial<FormState> {
  return {
    imageUri: receipt.imageUri,
    storeName: receipt.storeName,
    purchaseDate: receipt.purchaseDate,
    total: receipt.total > 0 ? String(receipt.total) : '',
    currency: receipt.currency,
    warrantyExpiresAt: receipt.warrantyExpiresAt ?? '',
    returnDeadlineAt: receipt.returnDeadlineAt ?? '',
    notes: receipt.notes,
  };
}

export function ReceiptForm({
  initialValues,
  initialItems,
  submitLabel,
  onSubmit,
  noticeMessage,
  noticeAction,
}: Props) {
  const defaultCurrency = useSettingsStore((s) => s.defaultCurrency);
  const [imageUri] = useState(initialValues?.imageUri ?? '');
  const [items, setItems] = useState<ItemFormRow[]>(() =>
    itemsToRows(initialItems ?? []),
  );
  const [storeName, setStoreName] = useState(initialValues?.storeName ?? '');
  const [purchaseDate, setPurchaseDate] = useState(
    initialValues?.purchaseDate ?? todayISODate(),
  );
  const [total, setTotal] = useState(initialValues?.total ?? '');
  const [currency, setCurrency] = useState(
    initialValues?.currency ?? defaultCurrency,
  );
  const [warrantyExpiresAt, setWarrantyExpiresAt] = useState(
    initialValues?.warrantyExpiresAt ?? '',
  );
  const [returnDeadlineAt, setReturnDeadlineAt] = useState(
    initialValues?.returnDeadlineAt ?? '',
  );
  const [notes, setNotes] = useState(initialValues?.notes ?? '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!storeName.trim()) next.storeName = 'Required';
    if (!purchaseDate) next.purchaseDate = 'Required';
    const totalNum = Number(total);
    if (!total || Number.isNaN(totalNum) || totalNum < 0) {
      next.total = 'Enter a valid amount';
    }
    if (!currency.trim()) next.currency = 'Required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSubmitting(true);
    try {
      await onSubmit({
        imageUri,
        storeName: storeName.trim(),
        purchaseDate,
        total: Number(total),
        currency: currency.trim().toUpperCase(),
        rawOcrText: '',
        warrantyExpiresAt: warrantyExpiresAt || null,
        returnDeadlineAt: returnDeadlineAt || null,
        notes: notes.trim(),
        items: rowsToItems(items),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          {imageUri ? (
            <View style={styles.imagePreview}>
              <Image
                source={{ uri: imageUri }}
                style={styles.imagePreviewImage}
                contentFit="cover"
              />
            </View>
          ) : null}
          {noticeMessage ? (
            <View style={styles.notice}>
              <Text style={styles.noticeText}>{noticeMessage}</Text>
              {noticeAction ? (
                <Pressable
                  style={({ pressed }) => [
                    styles.noticeAction,
                    pressed && styles.noticeActionPressed,
                  ]}
                  onPress={noticeAction.onPress}
                  accessibilityRole="button"
                  accessibilityLabel={noticeAction.label}
                >
                  <Text style={styles.noticeActionLabel}>
                    {noticeAction.label}
                  </Text>
                </Pressable>
              ) : null}
            </View>
          ) : null}
          <TextField
            label="Store"
            value={storeName}
            onChangeText={setStoreName}
            error={errors.storeName}
            placeholder="SM Supermarket"
            autoCapitalize="words"
          />
          <DateField
            label="Purchase date"
            value={purchaseDate}
            onChange={setPurchaseDate}
            error={errors.purchaseDate}
          />
          <View style={styles.row}>
            <View style={styles.flex}>
              <TextField
                label="Total"
                value={total}
                onChangeText={setTotal}
                error={errors.total}
                placeholder="0.00"
                keyboardType="decimal-pad"
              />
            </View>
            <View style={styles.currencyCol}>
              <TextField
                label="Currency"
                value={currency}
                onChangeText={setCurrency}
                error={errors.currency}
                placeholder={defaultCurrency}
                autoCapitalize="characters"
                maxLength={3}
              />
            </View>
          </View>
          <View style={styles.warrantyGroup}>
            <DateField
              label="Warranty expires (optional)"
              value={warrantyExpiresAt}
              onChange={setWarrantyExpiresAt}
              clearable
            />
            <WarrantyPresets
              purchaseDate={purchaseDate}
              value={warrantyExpiresAt}
              onChange={setWarrantyExpiresAt}
            />
          </View>
          <DateField
            label="Return deadline (optional)"
            value={returnDeadlineAt}
            onChange={setReturnDeadlineAt}
            clearable
          />
          <TextField
            label="Notes (optional)"
            value={notes}
            onChangeText={setNotes}
            multiline
            placeholder="Anything to remember about this purchase?"
          />

          <View style={styles.itemsSection}>
            <Text style={styles.itemsHeader}>Items</Text>
            <ItemsEditor items={items} onChange={setItems} />
          </View>
        </ScrollView>

        <Pressable
          style={[styles.save, submitting && styles.saveDisabled]}
          onPress={handleSubmit}
          disabled={submitting}
          accessibilityRole="button"
        >
          <Text style={styles.saveLabel}>
            {submitting ? 'Saving…' : submitLabel}
          </Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const WARRANTY_PRESETS = [
  { label: '1 mo', months: 1 },
  { label: '3 mo', months: 3 },
  { label: '6 mo', months: 6 },
  { label: '1 yr', months: 12 },
  { label: '2 yr', months: 24 },
] as const;

function WarrantyPresets({
  purchaseDate,
  value,
  onChange,
}: {
  purchaseDate: string;
  value: string;
  onChange: (next: string) => void;
}) {
  const activeMonths = WARRANTY_PRESETS.find(
    (p) => addMonths(purchaseDate, p.months) === value,
  )?.months;

  return (
    <View style={presetStyles.row}>
      {WARRANTY_PRESETS.map((p) => {
        const active = activeMonths === p.months;
        return (
          <Pressable
            key={p.months}
            onPress={() =>
              onChange(active ? '' : addMonths(purchaseDate, p.months))
            }
            style={[presetStyles.chip, active && presetStyles.chipActive]}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            accessibilityLabel={`Warranty ${p.label}`}
          >
            <Text
              style={[presetStyles.label, active && presetStyles.labelActive]}
            >
              {p.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

type TextFieldProps = {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  error?: string;
  placeholder?: string;
  multiline?: boolean;
  autoCapitalize?: TextInputProps['autoCapitalize'];
  keyboardType?: KeyboardTypeOptions;
  maxLength?: number;
};

function TextField({
  label,
  value,
  onChangeText,
  error,
  placeholder,
  multiline,
  autoCapitalize,
  keyboardType,
  maxLength,
}: TextFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={lightColors.textDim}
        autoCapitalize={autoCapitalize}
        keyboardType={keyboardType}
        maxLength={maxLength}
        multiline={multiline}
        style={[
          styles.input,
          multiline && styles.inputMultiline,
          error ? styles.inputError : null,
        ]}
      />
      {error ? <Text style={styles.fieldError}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: lightColors.background },
  flex: { flex: 1 },
  scroll: {
    padding: spacing.xl,
    gap: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  imagePreview: {
    aspectRatio: 0.74,
    maxHeight: 220,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 200,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: lightColors.surface,
    borderWidth: 1,
    borderColor: lightColors.border,
  },
  imagePreviewImage: {
    width: '100%',
    height: '100%',
  },
  notice: {
    backgroundColor: lightColors.warningSoft,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.sm,
  },
  noticeText: {
    ...typography.caption,
    color: lightColors.warning,
  },
  noticeAction: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.sm + 2,
    borderWidth: 1,
    borderColor: lightColors.warning,
    backgroundColor: 'transparent',
  },
  noticeActionPressed: {
    backgroundColor: 'rgba(122,68,34,0.08)',
  },
  noticeActionLabel: {
    ...typography.caption,
    fontWeight: '600',
    color: lightColors.warning,
  },
  itemsSection: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  itemsHeader: {
    ...typography.label,
    color: lightColors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  field: { gap: spacing.xs },
  fieldLabel: {
    ...typography.label,
    color: lightColors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  input: {
    ...typography.body,
    color: lightColors.text,
    backgroundColor: lightColors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderWidth: 1,
    borderColor: lightColors.border,
  },
  inputMultiline: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: lightColors.danger,
  },
  fieldError: {
    ...typography.caption,
    color: lightColors.danger,
  },
  row: { flexDirection: 'row', gap: spacing.md },
  currencyCol: { width: 110 },
  save: {
    marginHorizontal: spacing.xl,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
    paddingVertical: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: lightColors.primary,
    alignItems: 'center',
  },
  saveDisabled: { opacity: 0.5 },
  saveLabel: {
    ...typography.bodyStrong,
    color: lightColors.textInverse,
  },
  warrantyGroup: {
    gap: spacing.sm,
  },
});

const presetStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  chip: {
    paddingHorizontal: spacing.md,
    height: 28,
    justifyContent: 'center',
    borderRadius: radius.sm + 2,
    borderWidth: 1,
    borderColor: lightColors.outline,
    backgroundColor: 'transparent',
  },
  chipActive: {
    backgroundColor: lightColors.primarySoft,
    borderColor: 'transparent',
  },
  label: {
    ...typography.caption,
    fontWeight: '500',
    color: lightColors.textMuted,
  },
  labelActive: {
    color: lightColors.primarySoftText,
  },
});
