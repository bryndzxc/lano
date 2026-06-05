import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Feather from '@expo/vector-icons/Feather';

import { ReceiptCard } from '@/components/ReceiptCard';
import * as receiptsRepo from '@/services/db/receipts';
import { lightColors, radius, spacing, typography } from '@/theme';
import type { Receipt } from '@/types';
import { addDays, todayISODate } from '@/utils/date';

const DEBOUNCE_MS = 200;

type RangePreset = 'all' | '30d' | '90d' | '1y';

const PRESETS: { key: RangePreset; label: string; days: number | null }[] = [
  { key: 'all', label: 'Any time', days: null },
  { key: '30d', label: '30 days', days: 30 },
  { key: '90d', label: '90 days', days: 90 },
  { key: '1y', label: '1 year', days: 365 },
];

function rangeForPreset(
  preset: RangePreset,
): receiptsRepo.SearchRange | undefined {
  const def = PRESETS.find((p) => p.key === preset);
  if (!def?.days) return undefined;
  const today = todayISODate();
  return { from: addDays(today, -def.days), to: today };
}

export function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [preset, setPreset] = useState<RangePreset>('all');
  const [results, setResults] = useState<Receipt[]>([]);
  const [searching, setSearching] = useState(false);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    const handle = setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
    return () => clearTimeout(handle);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    const range = rangeForPreset(preset);
    const hasFilter = trimmed.length > 0 || !!range;

    if (!hasFilter) {
      setResults([]);
      setSearching(false);
      return;
    }

    setSearching(true);
    let cancelled = false;
    const handle = setTimeout(async () => {
      try {
        const rows = await receiptsRepo.search(trimmed, range);
        if (!cancelled) setResults(rows);
      } finally {
        if (!cancelled) setSearching(false);
      }
    }, DEBOUNCE_MS);

    return () => {
      cancelled = true;
      clearTimeout(handle);
    };
  }, [query, preset]);

  const trimmedQuery = query.trim();
  const hasFilter = trimmedQuery.length > 0 || preset !== 'all';
  const showInitial = !hasFilter;
  const showEmpty = !showInitial && !searching && results.length === 0;
  const showResults = !showInitial && results.length > 0;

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
        <View style={styles.searchBox}>
          <Feather name="search" size={18} color={lightColors.textMuted} />
          <TextInput
            ref={inputRef}
            value={query}
            onChangeText={setQuery}
            placeholder="Search store, item, notes…"
            placeholderTextColor={lightColors.textDim}
            style={styles.input}
            returnKeyType="search"
            autoCorrect={false}
            autoCapitalize="none"
          />
          {query ? (
            <Pressable
              onPress={() => setQuery('')}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Feather name="x" size={18} color={lightColors.textMuted} />
            </Pressable>
          ) : null}
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipsScroll}
        contentContainerStyle={styles.chipsRow}
      >
        {PRESETS.map((p) => {
          const active = preset === p.key;
          return (
            <Pressable
              key={p.key}
              onPress={() => setPreset(p.key)}
              style={[styles.chip, active && styles.chipActive]}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
            >
              <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>
                {p.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {showInitial ? (
        <View style={styles.center}>
          <Feather name="search" size={28} color={lightColors.textDim} />
          <Text style={styles.hintTitle}>Find anything in your vault</Text>
          <Text style={styles.hintBody}>
            Search by store name, item name, or notes — and narrow by date.
          </Text>
        </View>
      ) : showEmpty ? (
        <View style={styles.center}>
          <Text style={styles.emptyTitle}>
            {trimmedQuery
              ? `No matches for “${trimmedQuery}”`
              : 'No receipts in this date range'}
          </Text>
          <Text style={styles.hintBody}>
            Try a different store, item, or wider date range.
          </Text>
        </View>
      ) : showResults ? (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          style={styles.list}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => <ReceiptCard receipt={item} />}
          ItemSeparatorComponent={() => <View style={styles.sep} />}
          keyboardShouldPersistTaps="handled"
        />
      ) : searching ? (
        <View style={styles.center}>
          <ActivityIndicator color={lightColors.text} />
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: lightColors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    height: 44,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: lightColors.surface,
    borderWidth: 1,
    borderColor: lightColors.border,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: lightColors.text,
    paddingVertical: 0,
  },
  chipsScroll: {
    flexGrow: 0,
    flexShrink: 0,
  },
  chipsRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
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
  chipLabel: {
    ...typography.caption,
    fontWeight: '500',
    color: lightColors.textMuted,
  },
  chipLabelActive: {
    color: lightColors.primarySoftText,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxxl,
  },
  sep: { height: spacing.sm },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  hintTitle: {
    ...typography.h2,
    color: lightColors.text,
    textAlign: 'center',
  },
  hintBody: {
    ...typography.body,
    color: lightColors.textMuted,
    textAlign: 'center',
    maxWidth: 280,
  },
  emptyTitle: {
    ...typography.bodyStrong,
    color: lightColors.text,
    textAlign: 'center',
  },
});
