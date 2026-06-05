import { StyleSheet, View } from 'react-native';

import { lightColors } from '@/theme';

type Props = {
  tint?: string;
  width?: number;
  height?: number;
};

export const RECEIPT_TINTS = [
  '#E8DCC2',
  '#EFE7D5',
  '#E5DCC8',
  '#E2E5E8',
  '#D9D5CD',
  '#E8DDC8',
] as const;

export function pickTint(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return RECEIPT_TINTS[hash % RECEIPT_TINTS.length];
}

export function ReceiptThumb({ tint = RECEIPT_TINTS[0], width = 48, height = 60 }: Props) {
  return (
    <View
      style={[
        styles.thumb,
        { width, height, backgroundColor: tint },
      ]}
    >
      <View style={[styles.line, styles.title, { top: 9 }]} />
      <View style={[styles.line, styles.text, { top: 18, right: 14 }]} />
      <View style={[styles.line, styles.text, { top: 24, right: 22 }]} />
      <View style={[styles.line, styles.bottom, { bottom: 10 }]} />
      <View style={styles.bottomShade} pointerEvents="none" />
    </View>
  );
}

const styles = StyleSheet.create({
  thumb: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: lightColors.border,
    overflow: 'hidden',
    position: 'relative',
  },
  line: {
    position: 'absolute',
    left: 7,
    borderRadius: 1,
  },
  title: {
    right: 7,
    height: 4,
    backgroundColor: 'rgba(26,31,46,0.45)',
  },
  text: {
    height: 2,
    backgroundColor: 'rgba(26,31,46,0.2)',
  },
  bottom: {
    right: 7,
    height: 3,
    backgroundColor: 'rgba(26,31,46,0.32)',
  },
  bottomShade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 10,
    backgroundColor: 'rgba(26,31,46,0.06)',
  },
});
