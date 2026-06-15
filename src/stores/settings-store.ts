/**
 * Réglages persistés de l'utilisateur (Zustand + persist sur AsyncStorage).
 *
 * Contient les préférences durables, locales à l'appareil et non sensibles :
 * thème, fin d'onboarding, et plus tard les toggles (binaural, notifications…).
 * Rien d'identifiant ici — les secrets vont dans SecureStore (PROJECT_SPEC §8).
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { ThemePreference } from '@/theme/colors';

export type SettingsState = {
  /** Préférence de thème (résolue par useTheme avec le scheme système). */
  themePreference: ThemePreference;
  /** L'onboarding A1→A5 a-t-il déjà été complété ? */
  onboardingCompleted: boolean;
  /** Pseudonyme libre choisi (aucun lien avec l'identité réelle — §2.1). */
  pseudo: string | null;
  /** Code structure (6 car., optionnel). Lie à un établissement sans révéler l'identité. */
  structureCode: string | null;
  /** Fond sonore binaural du lecteur (off par défaut — l'utilisateur l'active). */
  binauralEnabled: boolean;
  /** Volume du fond binaural sur une échelle 0–10 (5 par défaut). */
  binauralVolume: number;
  /** Notifications — TOUT off par défaut (opt-in strict, §9). */
  notifProgramme: boolean;
  notifResume: boolean;
  notifMessages: boolean;
  /** true une fois les valeurs persistées rechargées (évite un flash au lancement). */
  hasHydrated: boolean;

  setThemePreference: (preference: ThemePreference) => void;
  setOnboardingCompleted: (completed: boolean) => void;
  setIdentity: (identity: { pseudo: string; structureCode: string | null }) => void;
  setBinauralEnabled: (enabled: boolean) => void;
  setBinauralVolume: (value: number) => void;
  setNotification: (key: 'programme' | 'resume' | 'messages', value: boolean) => void;
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      themePreference: 'system',
      onboardingCompleted: false,
      pseudo: null,
      structureCode: null,
      binauralEnabled: false,
      binauralVolume: 5,
      notifProgramme: false,
      notifResume: false,
      notifMessages: false,
      hasHydrated: false,

      setThemePreference: (themePreference) => set({ themePreference }),
      setOnboardingCompleted: (onboardingCompleted) => set({ onboardingCompleted }),
      setIdentity: ({ pseudo, structureCode }) => set({ pseudo, structureCode }),
      setBinauralEnabled: (binauralEnabled) => set({ binauralEnabled }),
      setBinauralVolume: (binauralVolume) =>
        set({ binauralVolume: Math.max(0, Math.min(10, binauralVolume)) }),
      setNotification: (key, value) =>
        set(
          key === 'programme'
            ? { notifProgramme: value }
            : key === 'resume'
              ? { notifResume: value }
              : { notifMessages: value },
        ),
    }),
    {
      name: 'emolynx-settings',
      storage: createJSONStorage(() => AsyncStorage),
      // Seules les valeurs durables sont persistées (pas le flag d'hydratation).
      partialize: (state) => ({
        themePreference: state.themePreference,
        onboardingCompleted: state.onboardingCompleted,
        pseudo: state.pseudo,
        structureCode: state.structureCode,
        binauralEnabled: state.binauralEnabled,
        binauralVolume: state.binauralVolume,
        notifProgramme: state.notifProgramme,
        notifResume: state.notifResume,
        notifMessages: state.notifMessages,
      }),
      onRehydrateStorage: () => (state) => {
        useSettingsStore.setState({ hasHydrated: true });
        void state;
      },
    },
  ),
);
