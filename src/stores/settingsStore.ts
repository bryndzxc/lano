import { getLocales } from 'expo-localization';
import { create as createStore } from 'zustand';

import * as settingsRepo from '@/services/db/settings';

const NOTIFICATIONS_KEY = 'notificationsEnabled';
const ONBOARDING_KEY = 'onboarding_completed';
const DEFAULT_CURRENCY_KEY = 'default_currency';
const FALLBACK_CURRENCY = 'USD';

function detectLocaleCurrency(): string {
  try {
    const locale = getLocales()[0];
    const fromLocale = locale?.currencyCode;
    if (typeof fromLocale === 'string' && /^[A-Z]{3}$/.test(fromLocale)) {
      return fromLocale;
    }
  } catch {
    // ignore — locale lookup is best-effort
  }
  return FALLBACK_CURRENCY;
}

type SettingsState = {
  notificationsEnabled: boolean;
  onboardingCompleted: boolean;
  defaultCurrency: string;
  bootstrapped: boolean;
  bootstrap: () => Promise<void>;
  setNotificationsEnabled: (enabled: boolean) => Promise<void>;
  setOnboardingCompleted: (done: boolean) => Promise<void>;
  setDefaultCurrency: (code: string) => Promise<void>;
};

export const useSettingsStore = createStore<SettingsState>((set, get) => ({
  notificationsEnabled: true,
  onboardingCompleted: false,
  defaultCurrency: FALLBACK_CURRENCY,
  bootstrapped: false,

  bootstrap: async () => {
    if (get().bootstrapped) return;
    const [notifRaw, onboardingRaw, currencyRaw] = await Promise.all([
      settingsRepo.getSetting(NOTIFICATIONS_KEY),
      settingsRepo.getSetting(ONBOARDING_KEY),
      settingsRepo.getSetting(DEFAULT_CURRENCY_KEY),
    ]);

    let defaultCurrency: string;
    if (typeof currencyRaw === 'string' && /^[A-Z]{3}$/.test(currencyRaw)) {
      defaultCurrency = currencyRaw;
    } else {
      defaultCurrency = detectLocaleCurrency();
      // persist the detected value so subsequent launches are stable
      await settingsRepo.setSetting(DEFAULT_CURRENCY_KEY, defaultCurrency);
    }

    set({
      notificationsEnabled: notifRaw === null ? true : notifRaw === 'true',
      onboardingCompleted: onboardingRaw === 'true',
      defaultCurrency,
      bootstrapped: true,
    });
  },

  setNotificationsEnabled: async (enabled) => {
    await settingsRepo.setSetting(NOTIFICATIONS_KEY, enabled ? 'true' : 'false');
    set({ notificationsEnabled: enabled });
  },

  setOnboardingCompleted: async (done) => {
    await settingsRepo.setSetting(ONBOARDING_KEY, done ? 'true' : 'false');
    set({ onboardingCompleted: done });
  },

  setDefaultCurrency: async (code) => {
    const normalized = code.trim().toUpperCase();
    if (!/^[A-Z]{3}$/.test(normalized)) return;
    await settingsRepo.setSetting(DEFAULT_CURRENCY_KEY, normalized);
    set({ defaultCurrency: normalized });
  },
}));
