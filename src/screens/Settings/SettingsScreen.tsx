import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Constants from 'expo-constants';
import Feather from '@expo/vector-icons/Feather';

import { BottomNav } from '@/components/BottomNav';
import { CURRENCIES, CurrencyPicker } from '@/components/CurrencyPicker';
import * as settingsRepo from '@/services/db/settings';
import {
  cancelAllScheduled,
  scheduleForReceipt,
} from '@/services/notifications/scheduler';
import { useReceiptsStore } from '@/stores/receiptsStore';
import { useSettingsStore } from '@/stores/settingsStore';
import { lightColors, radius, spacing, typography } from '@/theme';

export function SettingsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const notificationsEnabled = useSettingsStore((s) => s.notificationsEnabled);
  const setNotificationsEnabled = useSettingsStore(
    (s) => s.setNotificationsEnabled,
  );
  const defaultCurrency = useSettingsStore((s) => s.defaultCurrency);
  const setDefaultCurrency = useSettingsStore((s) => s.setDefaultCurrency);
  const receipts = useReceiptsStore((s) => s.receipts);
  const reloadReceipts = useReceiptsStore((s) => s.reload);

  const [currencyPickerOpen, setCurrencyPickerOpen] = useState(false);

  const selectedCurrency =
    CURRENCIES.find((c) => c.code === defaultCurrency) ?? null;

  const appVersion =
    (Constants.expoConfig?.version as string | undefined) ?? '1.0.0';

  const handleToggleNotifications = async (next: boolean) => {
    await setNotificationsEnabled(next);
    if (next) {
      for (const r of receipts) {
        if (r.warrantyExpiresAt || r.returnDeadlineAt) {
          await scheduleForReceipt(r);
        }
      }
    } else {
      await cancelAllScheduled();
    }
  };

  const handlePickCurrency = async (code: string) => {
    if (code !== defaultCurrency) {
      await setDefaultCurrency(code);
    }
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear all receipts?',
      'This permanently deletes every receipt, item, and cached scan from this device. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete everything',
          style: 'destructive',
          onPress: async () => {
            await cancelAllScheduled();
            await settingsRepo.clearAllReceiptData();
            await reloadReceipts();
            Alert.alert('Cleared', 'Your vault is empty.');
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          hitSlop={8}
          style={styles.backBtn}
          accessibilityRole="button"
          accessibilityLabel="Back"
        >
          <Feather name="arrow-left" size={22} color={lightColors.text} />
        </Pressable>
        <Text style={styles.title}>Settings</Text>
        <View style={styles.backBtn} />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: 80 + insets.bottom + spacing.lg },
        ]}
      >
        <Section title="Notifications">
          <Row
            label="Reminders"
            description="Warranty and return deadline alerts"
          >
            <Switch
              value={notificationsEnabled}
              onValueChange={handleToggleNotifications}
              trackColor={{
                false: lightColors.border,
                true: lightColors.primary,
              }}
            />
          </Row>
        </Section>

        <Section title="Receipts">
          <Pressable
            style={({ pressed }) => [
              styles.pickerRow,
              pressed && styles.pickerRowPressed,
            ]}
            onPress={() => setCurrencyPickerOpen(true)}
            accessibilityRole="button"
            accessibilityLabel="Choose default currency"
          >
            <View style={styles.rowText}>
              <Text style={styles.rowLabel}>Default currency</Text>
              <Text style={styles.rowDescription}>
                Used when adding manually or when OCR can&apos;t infer a code
              </Text>
            </View>
            <View style={styles.pickerValue}>
              <Text style={styles.pickerValueText}>
                {selectedCurrency
                  ? `${selectedCurrency.symbol}  ${defaultCurrency}`
                  : defaultCurrency}
              </Text>
              <Feather
                name="chevron-right"
                size={18}
                color={lightColors.textMuted}
              />
            </View>
          </Pressable>
        </Section>

        <Section title="Data">
          <Pressable
            style={({ pressed }) => [
              styles.dangerRow,
              pressed && styles.dangerRowPressed,
            ]}
            onPress={handleClearData}
            accessibilityRole="button"
          >
            <View style={styles.rowText}>
              <Text style={styles.dangerLabel}>Clear all receipts</Text>
              <Text style={styles.rowDescription}>
                Permanently delete every receipt on this device
              </Text>
            </View>
            <Feather name="trash-2" size={18} color={lightColors.danger} />
          </Pressable>
        </Section>

        <Section title="About">
          <Row label="Version">
            <Text style={styles.rowValue}>{appVersion}</Text>
          </Row>
        </Section>
      </ScrollView>

      <BottomNav
        active="settings"
        onPressTab={(tab) => {
          if (tab === 'vault') router.back();
        }}
      />

      <CurrencyPicker
        visible={currencyPickerOpen}
        selected={defaultCurrency}
        onSelect={handlePickCurrency}
        onClose={() => setCurrencyPickerOpen(false)}
      />
    </SafeAreaView>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionBody}>{children}</View>
    </View>
  );
}

function Row({
  label,
  description,
  children,
}: {
  label: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <View style={styles.row}>
      <View style={styles.rowText}>
        <Text style={styles.rowLabel}>{label}</Text>
        {description ? (
          <Text style={styles.rowDescription}>{description}</Text>
        ) : null}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: lightColors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    ...typography.h2,
    color: lightColors.text,
  },
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxxl,
    gap: spacing.lg,
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    ...typography.label,
    color: lightColors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    paddingHorizontal: spacing.xs,
  },
  sectionBody: {
    backgroundColor: lightColors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: lightColors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
    minHeight: 56,
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
  rowLabel: {
    ...typography.body,
    color: lightColors.text,
  },
  rowDescription: {
    ...typography.caption,
    color: lightColors.textMuted,
  },
  rowValue: {
    ...typography.body,
    color: lightColors.textMuted,
  },
  pickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
    minHeight: 56,
  },
  pickerRowPressed: {
    backgroundColor: 'rgba(26,31,46,0.04)',
  },
  pickerValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  pickerValueText: {
    ...typography.body,
    color: lightColors.text,
    fontWeight: '600',
  },
  dangerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
    minHeight: 56,
  },
  dangerRowPressed: {
    backgroundColor: 'rgba(181,58,58,0.08)',
  },
  dangerLabel: {
    ...typography.body,
    color: lightColors.danger,
    fontWeight: '600',
  },
});
