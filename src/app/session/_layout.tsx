import { Stack } from 'expo-router';

import { useTheme } from '@/theme';

export default function SessionLayout() {
  const { colors } = useTheme();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
        contentStyle: { backgroundColor: colors.background },
      }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="closing" options={{ animation: 'fade' }} />
    </Stack>
  );
}
