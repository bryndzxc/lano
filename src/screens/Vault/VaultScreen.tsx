import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Feather from '@expo/vector-icons/Feather';

import { BottomNav } from '@/components/BottomNav';
import { Chip } from '@/components/Chip';
import { EmptyVaultIllustration } from '@/components/EmptyVaultIllustration';
import { LanoMark } from '@/components/LanoMark';
import { ReceiptCard } from '@/components/ReceiptCard';
import { SummaryCard } from '@/components/SummaryCard';
import { useReceiptsStore } from '@/stores/receiptsStore';
import { useSettingsStore } from '@/stores/settingsStore';
import { lightColors, radius, spacing, typography } from '@/theme';
import { computeVaultStats } from '@/utils/receipt';

export function VaultScreen() {
  const router = useRouter();
  const receipts = useReceiptsStore((s) => s.receipts);
  const loading = useReceiptsStore((s) => s.loading);
  const bootstrapped = useReceiptsStore((s) => s.bootstrapped);
  const defaultCurrency = useSettingsStore((s) => s.defaultCurrency);
  const insets = useSafeAreaInsets();

  const stats = computeVaultStats(receipts);
  const currency = defaultCurrency;
  const hasNotifications = stats.expiringCount > 0;

  const showLoading = !bootstrapped && loading;
  const showEmpty = bootstrapped && receipts.length === 0;
  const showList = receipts.length > 0;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <View style={styles.brand}>
          <LanoMark size={32} />
          <Text style={styles.wordmark}>Lano</Text>
        </View>
        <View style={styles.headerActions}>
          <Pressable
            style={styles.iconBtn}
            hitSlop={6}
            accessibilityLabel="Search"
            onPress={() => router.push('/search')}
          >
            <Feather name="search" size={22} color={lightColors.textMuted} />
          </Pressable>
          <Pressable style={styles.iconBtn} hitSlop={6} accessibilityLabel="Notifications">
            <Feather name="bell" size={22} color={lightColors.textMuted} />
            {hasNotifications ? <View style={styles.notifDot} /> : null}
          </Pressable>
        </View>
      </View>

      {showLoading ? (
        <View style={styles.center}>
          <ActivityIndicator color={lightColors.text} />
        </View>
      ) : showEmpty ? (
        <View
          style={[
            styles.emptyContainer,
            { paddingBottom: 80 + insets.bottom + spacing.lg },
          ]}
        >
          <View style={styles.emptyHero}>
            <Text style={styles.emptyEyebrow}>Welcome to Lano</Text>
            <Text style={styles.emptyTagline}>Every purchase, protected.</Text>
          </View>

          <EmptyVaultIllustration />

          <View style={styles.emptyMessage}>
            <Text style={styles.emptyTitle}>Your vault is empty</Text>
            <Text style={styles.emptyBody}>
              Scan your first receipt and Lano will keep it safe — with warranty
              and return reminders set automatically.
            </Text>
          </View>

          <View style={styles.emptyActions}>
            <Pressable
              style={({ pressed }) => [
                styles.emptyPrimary,
                pressed && styles.emptyPrimaryPressed,
              ]}
              onPress={() => router.push('/scan')}
              accessibilityRole="button"
              accessibilityLabel="Scan your first receipt"
            >
              <Feather name="maximize" size={22} color="#FFFFFF" />
              <Text style={styles.emptyPrimaryLabel}>Scan your first receipt</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.emptySecondary,
                pressed && styles.emptySecondaryPressed,
              ]}
              onPress={() => router.push('/receipt/new')}
              accessibilityRole="button"
              accessibilityLabel="Add manually"
            >
              <Feather name="edit-3" size={20} color={lightColors.text} />
              <Text style={styles.emptySecondaryLabel}>Add manually</Text>
            </Pressable>
          </View>
        </View>
      ) : showList ? (
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            { paddingBottom: 80 + insets.bottom + 160 },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <SummaryCard stats={stats} currency={currency} />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRow}
          >
            <Chip tone="gold">All</Chip>
            <Chip tone="outline" icon="shield">
              Warranties
            </Chip>
            <Chip tone="outline" icon="clock">
              Returns
            </Chip>
            <Chip tone="outline" icon="grid">
              Categories
            </Chip>
          </ScrollView>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent receipts</Text>
            <Text style={styles.sectionLink}>See all</Text>
          </View>

          <View style={styles.list}>
            {receipts.map((r) => (
              <ReceiptCard key={r.id} receipt={r} />
            ))}
          </View>
        </ScrollView>
      ) : null}

      {showList ? (
        <>
          <Pressable
            style={({ pressed }) => [
              styles.manualFab,
              { bottom: 80 + insets.bottom + 88 },
              pressed && styles.manualFabPressed,
            ]}
            onPress={() => router.push('/receipt/new')}
            accessibilityRole="button"
            accessibilityLabel="Add receipt manually"
          >
            <Feather name="edit-3" size={20} color={lightColors.text} />
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              styles.fab,
              { bottom: 80 + insets.bottom + 20 },
              pressed && styles.fabPressed,
            ]}
            onPress={() => router.push('/scan')}
            accessibilityRole="button"
            accessibilityLabel="Scan receipt"
          >
            <Feather name="maximize" size={22} color="#FFFFFF" />
            <Text style={styles.fabLabel}>Scan receipt</Text>
          </Pressable>
        </>
      ) : null}

      <BottomNav
        active="vault"
        onPressTab={(tab) => {
          if (tab === 'settings') router.push('/settings');
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightColors.background,
  },
  header: {
    height: 64,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  wordmark: {
    fontSize: 22,
    fontWeight: '500',
    letterSpacing: -0.2,
    color: lightColors.text,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: lightColors.accent,
    borderWidth: 1.5,
    borderColor: lightColors.background,
  },
  scroll: {
    paddingHorizontal: spacing.lg,
  },
  chipsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xs,
    paddingRight: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingHorizontal: 4,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: -0.1,
    color: lightColors.text,
  },
  sectionLink: {
    ...typography.caption,
    fontWeight: '600',
    color: lightColors.accent,
  },
  list: {
    gap: spacing.sm,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  emptyContainer: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
  },
  emptyHero: {
    gap: 6,
    marginBottom: spacing.xl + spacing.sm,
  },
  emptyEyebrow: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: lightColors.textDim,
  },
  emptyTagline: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '500',
    letterSpacing: -0.5,
    color: lightColors.text,
    maxWidth: 300,
  },
  emptyMessage: {
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '500',
    color: lightColors.text,
  },
  emptyBody: {
    ...typography.body,
    fontSize: 14,
    lineHeight: 21,
    color: lightColors.textDim,
    textAlign: 'center',
    maxWidth: 300,
  },
  emptyActions: {
    marginTop: 'auto',
    gap: spacing.md,
    paddingTop: spacing.lg,
  },
  emptyPrimary: {
    height: 56,
    borderRadius: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#0B0E14',
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  emptyPrimaryPressed: {
    backgroundColor: '#000000',
  },
  emptyPrimaryLabel: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.2,
    color: '#FFFFFF',
  },
  emptySecondary: {
    height: 48,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: lightColors.outline,
    backgroundColor: 'transparent',
  },
  emptySecondaryPressed: {
    backgroundColor: 'rgba(26,31,46,0.04)',
  },
  emptySecondaryLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: lightColors.text,
  },
  manualFab: {
    position: 'absolute',
    right: spacing.lg,
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: lightColors.surfaceHigh,
    borderWidth: 1,
    borderColor: lightColors.border,
    shadowColor: '#1A1F2E',
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  manualFabPressed: {
    backgroundColor: lightColors.surface,
  },
  fab: {
    position: 'absolute',
    right: spacing.lg,
    minWidth: 168,
    height: 56,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderRadius: 16,
    backgroundColor: '#0B0E14',
    shadowColor: '#000',
    shadowOpacity: 0.45,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
  },
  fabPressed: {
    backgroundColor: '#000000',
  },
  fabLabel: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.2,
    color: '#FFFFFF',
  },
});
