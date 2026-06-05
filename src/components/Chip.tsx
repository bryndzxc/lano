import type { ComponentProps, ReactNode } from 'react';
import { StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Feather from '@expo/vector-icons/Feather';

import { lightColors, radius, spacing, typography } from '@/theme';

type Tone = 'neutral' | 'gold' | 'sage' | 'warn' | 'outline';
type IconName = ComponentProps<typeof Feather>['name'];

type Props = {
  tone?: Tone;
  icon?: IconName;
  size?: 'sm' | 'md';
  children: ReactNode;
  style?: ViewStyle;
};

type ToneStyle = { bg: string; fg: string; border: string };

const TONES: Record<Tone, ToneStyle> = {
  neutral: {
    bg: 'rgba(26,31,46,0.06)',
    fg: lightColors.textMuted,
    border: 'transparent',
  },
  gold: {
    bg: lightColors.primarySoft,
    fg: lightColors.primarySoftText,
    border: 'transparent',
  },
  sage: {
    bg: lightColors.successSoft,
    fg: lightColors.success,
    border: 'transparent',
  },
  warn: {
    bg: lightColors.warningSoft,
    fg: lightColors.warning,
    border: 'transparent',
  },
  outline: {
    bg: 'transparent',
    fg: lightColors.textMuted,
    border: lightColors.outline,
  },
};

export function Chip({
  tone = 'neutral',
  icon,
  size = 'md',
  children,
  style,
}: Props) {
  const t = TONES[tone];
  const isSm = size === 'sm';
  const iconSize = isSm ? 12 : 14;

  return (
    <View
      style={[
        styles.base,
        isSm ? styles.sm : styles.md,
        { backgroundColor: t.bg, borderColor: t.border },
        style,
      ]}
    >
      {icon ? <Feather name={icon} size={iconSize} color={t.fg} /> : null}
      <Text
        style={[styles.label, isSm ? styles.labelSm : styles.labelMd, { color: t.fg }]}
      >
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: radius.sm + 2,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  md: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    height: 28,
  },
  sm: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    height: 22,
  },
  label: {
    fontWeight: '500',
    letterSpacing: 0.2,
  },
  labelMd: {
    fontSize: typography.caption.fontSize,
  },
  labelSm: {
    fontSize: 11,
  },
});
