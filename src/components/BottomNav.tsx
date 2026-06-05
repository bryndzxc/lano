import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';

import { lightColors } from '@/theme';

type IconName = ComponentProps<typeof Feather>['name'];

type TabKey = 'vault' | 'settings';

type TabDef = {
  key: TabKey;
  label: string;
  icon: IconName;
};

const TABS: TabDef[] = [
  { key: 'vault', label: 'Vault', icon: 'home' },
  { key: 'settings', label: 'Settings', icon: 'settings' },
];

type Props = {
  active: TabKey;
  onPressTab?: (tab: TabKey) => void;
};

export function BottomNav({ active, onPressTab }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.bar,
        { paddingBottom: insets.bottom, height: 80 + insets.bottom },
      ]}
    >
      {TABS.map((tab) => {
        const isActive = tab.key === active;
        return (
          <Pressable
            key={tab.key}
            style={styles.tab}
            onPress={() => onPressTab?.(tab.key)}
            accessibilityRole="button"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected: isActive }}
          >
            <View style={[styles.iconWrap, isActive ? styles.iconWrapActive : null]}>
              <Feather
                name={tab.icon}
                size={22}
                color={isActive ? lightColors.primarySoftText : lightColors.textMuted}
              />
            </View>
            <Text style={[styles.label, isActive ? styles.labelActive : null]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: lightColors.surface,
    borderTopWidth: 1,
    borderTopColor: lightColors.border,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-around',
    paddingTop: 12,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  iconWrap: {
    width: 64,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: {
    backgroundColor: lightColors.primarySoft,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.3,
    color: lightColors.textMuted,
  },
  labelActive: {
    fontWeight: '600',
    color: lightColors.text,
  },
});
