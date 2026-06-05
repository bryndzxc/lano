import { StyleSheet, View } from 'react-native';
import Feather from '@expo/vector-icons/Feather';

import { lightColors } from '@/theme';

const CARDS = [
  { rotate: '-9deg', translateX: -50, translateY: 22, tint: '#E5DCC8' },
  { rotate: '5deg', translateX: -8, translateY: 10, tint: '#EFE7D5' },
  { rotate: '-2deg', translateX: 24, translateY: 0, tint: '#FFFFFF' },
] as const;

export function EmptyVaultIllustration() {
  return (
    <View style={styles.container}>
      {CARDS.map((card, i) => (
        <View
          key={i}
          style={[
            styles.card,
            {
              backgroundColor: card.tint,
              transform: [
                { translateX: card.translateX - 70 },
                { translateY: card.translateY },
                { rotate: card.rotate },
              ],
            },
          ]}
        >
          <View style={styles.titleBar} />
          <View style={[styles.line, { width: '100%' }]} />
          <View style={[styles.line, { width: '85%' }]} />
          <View style={[styles.line, { width: '70%' }]} />

          {i === CARDS.length - 1 ? (
            <View style={styles.shieldBadge}>
              <Feather name="shield" size={20} color={lightColors.background} />
            </View>
          ) : null}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 240,
    height: 230,
    alignSelf: 'center',
    position: 'relative',
  },
  card: {
    position: 'absolute',
    left: '50%',
    top: 0,
    width: 140,
    height: 200,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: lightColors.border,
    padding: 16,
    shadowColor: '#1A1F2E',
    shadowOpacity: 0.18,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 12 },
    elevation: 6,
  },
  titleBar: {
    height: 8,
    width: '60%',
    backgroundColor: 'rgba(26,31,46,0.55)',
    borderRadius: 1,
    marginBottom: 12,
  },
  line: {
    height: 3,
    backgroundColor: 'rgba(26,31,46,0.18)',
    borderRadius: 1,
    marginBottom: 7,
  },
  shieldBadge: {
    position: 'absolute',
    right: -10,
    top: -10,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: lightColors.text,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1A1F2E',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
});
