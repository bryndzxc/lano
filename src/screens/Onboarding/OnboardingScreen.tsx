import { useRef, useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Feather from '@expo/vector-icons/Feather';

import { ensurePermissions } from '@/services/notifications/scheduler';
import { useSettingsStore } from '@/stores/settingsStore';
import { lightColors, radius, spacing, typography } from '@/theme';

type IconName = React.ComponentProps<typeof Feather>['name'];

type Slide = {
  icon: IconName;
  iconBg: string;
  iconColor: string;
  title: string;
  body: string;
};

const SLIDES: Slide[] = [
  {
    icon: 'camera',
    iconBg: lightColors.primarySoft,
    iconColor: lightColors.primarySoftText,
    title: 'Snap in seconds',
    body: 'Point your camera at any receipt — Lano keeps the original photo and pulls out the details.',
  },
  {
    icon: 'zap',
    iconBg: lightColors.successSoft,
    iconColor: lightColors.success,
    title: 'Auto-fills the details',
    body: 'Store, date, total, items — extracted automatically. Edit anything that looks off before you save.',
  },
  {
    icon: 'bell',
    iconBg: lightColors.warningSoft,
    iconColor: lightColors.warning,
    title: 'Never miss a deadline',
    body: 'Get reminders before warranty and return windows expire — so you never lose money on a forgotten claim.',
  },
];

export function OnboardingScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const setOnboardingCompleted = useSettingsStore(
    (s) => s.setOnboardingCompleted,
  );
  const scrollRef = useRef<ScrollView>(null);
  const [index, setIndex] = useState(0);
  const [finishing, setFinishing] = useState(false);

  const isLast = index === SLIDES.length - 1;

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const next = Math.round(e.nativeEvent.contentOffset.x / width);
    if (next !== index) setIndex(next);
  };

  const goNext = () => {
    if (isLast) {
      finish();
      return;
    }
    scrollRef.current?.scrollTo({ x: width * (index + 1), animated: true });
  };

  const finish = async () => {
    if (finishing) return;
    setFinishing(true);
    try {
      // Ask OS for notification permission as the user opts in to reminders.
      // We don't block on the result — the global toggle still controls whether
      // we attempt to schedule, and silent failures are handled downstream.
      await ensurePermissions();
    } catch {
      // noop — permission failure shouldn't block onboarding completion
    }
    await setOnboardingCompleted(true);
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
      <View style={styles.topBar}>
        {!isLast ? (
          <Pressable onPress={finish} hitSlop={8} accessibilityRole="button">
            <Text style={styles.skipLabel}>Skip</Text>
          </Pressable>
        ) : (
          <View style={styles.skipPlaceholder} />
        )}
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.pager}
      >
        {SLIDES.map((slide, i) => (
          <View key={i} style={[styles.slide, { width }]}>
            <View
              style={[styles.iconBadge, { backgroundColor: slide.iconBg }]}
            >
              <Feather name={slide.icon} size={56} color={slide.iconColor} />
            </View>
            <Text style={styles.slideTitle}>{slide.title}</Text>
            <Text style={styles.slideBody}>{slide.body}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.bottom}>
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === index && styles.dotActive]}
            />
          ))}
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.cta,
            pressed && styles.ctaPressed,
            finishing && styles.ctaDisabled,
          ]}
          onPress={goNext}
          disabled={finishing}
          accessibilityRole="button"
          accessibilityLabel={isLast ? 'Get started' : 'Continue'}
        >
          <Text style={styles.ctaLabel}>
            {finishing ? 'Setting up…' : isLast ? 'Get started' : 'Continue'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightColors.background,
  },
  topBar: {
    height: 44,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  skipLabel: {
    ...typography.body,
    fontWeight: '600',
    color: lightColors.textMuted,
  },
  skipPlaceholder: {
    width: 1,
    height: 1,
  },
  pager: {
    flex: 1,
  },
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
  },
  iconBadge: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  slideTitle: {
    fontSize: 28,
    fontWeight: '600',
    letterSpacing: -0.4,
    color: lightColors.text,
    textAlign: 'center',
  },
  slideBody: {
    ...typography.body,
    fontSize: 15,
    lineHeight: 22,
    color: lightColors.textMuted,
    textAlign: 'center',
    maxWidth: 320,
  },
  bottom: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.lg,
    gap: spacing.lg,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(26,31,46,0.15)',
  },
  dotActive: {
    backgroundColor: lightColors.text,
    width: 22,
  },
  cta: {
    height: 56,
    borderRadius: 28,
    backgroundColor: lightColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaPressed: {
    backgroundColor: lightColors.primaryPressed,
  },
  ctaDisabled: {
    opacity: 0.6,
  },
  ctaLabel: {
    ...typography.bodyStrong,
    color: lightColors.textInverse,
    letterSpacing: 0.2,
  },
});
