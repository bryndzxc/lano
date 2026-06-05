import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';
import { Stack, useRouter, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as Notifications from 'expo-notifications';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import 'react-native-reanimated';

import { useReceiptsStore } from '@/stores/receiptsStore';
import { useSettingsStore } from '@/stores/settingsStore';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function RootLayout() {
  const router = useRouter();
  const pathname = usePathname();
  const lastResponse = Notifications.useLastNotificationResponse();
  const handledIdRef = useRef<string | null>(null);
  const settingsBootstrapped = useSettingsStore((s) => s.bootstrapped);
  const onboardingCompleted = useSettingsStore((s) => s.onboardingCompleted);

  useEffect(() => {
    useSettingsStore.getState().bootstrap();
    useReceiptsStore.getState().bootstrap();
    if (Platform.OS === 'android') {
      Notifications.setNotificationChannelAsync('default', {
        name: 'Reminders',
        importance: Notifications.AndroidImportance.DEFAULT,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#0A84FF',
      }).catch((error) => console.warn('[notifications] channel setup failed', error));
    }
  }, []);

  useEffect(() => {
    if (!lastResponse) return;
    const responseId = lastResponse.notification.request.identifier;
    if (handledIdRef.current === responseId) return;
    handledIdRef.current = responseId;

    const data = lastResponse.notification.request.content.data as
      | { receiptId?: string }
      | undefined;
    if (data?.receiptId) {
      router.push({ pathname: '/receipt/[id]', params: { id: data.receiptId } });
    }
  }, [lastResponse, router]);

  useEffect(() => {
    if (!settingsBootstrapped) return;
    if (onboardingCompleted) return;
    if (pathname === '/onboarding') return;
    router.replace('/onboarding');
  }, [settingsBootstrapped, onboardingCompleted, pathname, router]);

  return (
    <SafeAreaProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false, gestureEnabled: false }} />
        <Stack.Screen name="scan" options={{ headerShown: false, presentation: 'fullScreenModal' }} />
        <Stack.Screen name="search" options={{ headerShown: false }} />
        <Stack.Screen name="settings" options={{ headerShown: false }} />
        <Stack.Screen name="receipt/new" options={{ title: 'Add receipt', presentation: 'modal' }} />
        <Stack.Screen name="receipt/[id]/index" options={{ title: 'Receipt' }} />
        <Stack.Screen name="receipt/[id]/edit" options={{ title: 'Edit receipt', presentation: 'modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
