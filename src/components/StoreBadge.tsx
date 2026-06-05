import { StyleSheet, Text, View } from 'react-native';

import { pickTint } from '@/components/ReceiptThumb';
import { lightColors, radius, typography } from '@/theme';

type Props = {
  storeName: string;
  size?: number;
};

export function StoreBadge({ storeName, size = 32 }: Props) {
  const initials = getInitials(storeName);
  const tint = pickTint(storeName || 'lano');

  return (
    <View
      style={[
        styles.badge,
        {
          width: size,
          height: size,
          borderRadius: radius.sm,
          backgroundColor: tint,
        },
      ]}
    >
      <Text style={[styles.label, { fontSize: Math.round(size * 0.4) }]}>
        {initials}
      </Text>
    </View>
  );
}

function getInitials(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return '·';
  const parts = trimmed.split(/\s+/).filter(Boolean);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: lightColors.border,
  },
  label: {
    ...typography.bodyStrong,
    fontWeight: '700',
    letterSpacing: 0.5,
    color: lightColors.text,
  },
});
