import { StyleSheet, Text, View } from 'react-native';

import { Chip } from '@/components/Chip';
import { lightColors, radius, spacing, typography } from '@/theme';
import { currencySymbol, splitAmount } from '@/utils/money';
import type { VaultStats } from '@/utils/receipt';

type Props = {
  stats: VaultStats;
  currency: string;
};

export function SummaryCard({ stats, currency }: Props) {
  const { whole, cents } = splitAmount(stats.totalAmount);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>Protected this year</Text>
        <Chip tone="gold" icon="shield">
          Vault active
        </Chip>
      </View>

      <View style={styles.amountRow}>
        <Text style={styles.symbol}>{currencySymbol(currency)}</Text>
        <Text style={styles.whole}>{whole}</Text>
        <Text style={styles.cents}>{cents}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.statsRow}>
        <Stat n={String(stats.receiptCount)} label="Receipts" sub="this year" />
        <Stat
          n={String(stats.warrantyCount)}
          label="Warranties"
          sub="active"
          divider
        />
        <Stat
          n={String(stats.expiringCount)}
          label="Expiring"
          sub="this week"
          divider
          warn={stats.expiringCount > 0}
        />
      </View>
    </View>
  );
}

type StatProps = {
  n: string;
  label: string;
  sub: string;
  divider?: boolean;
  warn?: boolean;
};

function Stat({ n, label, sub, divider, warn }: StatProps) {
  return (
    <View style={[styles.stat, divider ? styles.statDivider : null]}>
      <Text style={[styles.statN, warn ? styles.statNWarn : null]}>{n}</Text>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statSub}>{sub}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: lightColors.surfaceHigh,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: lightColors.border,
    padding: spacing.xl,
    gap: spacing.md,
    shadowColor: '#1A1F2E',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.4,
    color: lightColors.textDim,
    textTransform: 'uppercase',
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
    marginTop: spacing.xs,
  },
  symbol: {
    fontSize: 14,
    fontWeight: '500',
    color: lightColors.textMuted,
  },
  whole: {
    fontSize: 42,
    fontWeight: '500',
    letterSpacing: -1.2,
    color: lightColors.text,
    lineHeight: 46,
  },
  cents: {
    fontSize: 14,
    fontWeight: '500',
    color: lightColors.textDim,
  },
  divider: {
    height: 1,
    backgroundColor: lightColors.border,
    marginVertical: spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
  },
  stat: {
    flex: 1,
    paddingHorizontal: spacing.xs,
  },
  statDivider: {
    borderLeftWidth: 1,
    borderLeftColor: lightColors.border,
    paddingLeft: spacing.md,
  },
  statN: {
    fontSize: 22,
    fontWeight: '600',
    letterSpacing: -0.3,
    color: lightColors.text,
  },
  statNWarn: {
    color: lightColors.warning,
  },
  statLabel: {
    ...typography.caption,
    fontWeight: '600',
    color: lightColors.textMuted,
    marginTop: 2,
  },
  statSub: {
    fontSize: 11,
    color: lightColors.textDim,
    marginTop: 1,
  },
});
