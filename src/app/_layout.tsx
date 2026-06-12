import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, ThemeProvider as NavThemeProvider, Stack } from 'expo-router';
import * as SystemUI from 'expo-system-ui';
import { useEffect, useMemo } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { GlobalPlayer } from '@/features/player/global-player';
import { useSettingsStore } from '@/stores';
import { fontAssets, useTheme } from '@/theme';

export default function RootLayout() {
  const [fontsLoaded] = useFonts(fontAssets);
  const hasHydrated = useSettingsStore((s) => s.hasHydrated);
  const { colors, isDark } = useTheme();

  // Thème de navigation dérivé des tokens EMOLYNX (chrome natif cohérent).
  const navTheme = useMemo(() => {
    const base = isDark ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        background: colors.background,
        card: colors.backgroundElevated,
        text: colors.text,
        primary: colors.accent,
        border: colors.border,
        notification: colors.sos,
      },
    };
  }, [isDark, colors]);

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.background);
  }, [colors.background]);

  const ready = fontsLoaded && hasHydrated;

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.background }}>
      <NavThemeProvider value={navTheme}>
        <AnimatedSplashOverlay />
        {ready ? (
          <>
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: colors.background },
                animation: 'fade',
              }}>
              <Stack.Screen name="index" />
              <Stack.Screen name="(onboarding)" />
              <Stack.Screen name="(app)" />
              <Stack.Screen
                name="session"
                options={{ presentation: 'fullScreenModal', gestureEnabled: false }}
              />
              <Stack.Screen name="sos" options={{ presentation: 'modal' }} />
            </Stack>
            <GlobalPlayer />
          </>
        ) : null}
      </NavThemeProvider>
    </GestureHandlerRootView>
  );
}
