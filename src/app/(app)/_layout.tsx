import { Tabs } from 'expo-router';
import { View } from 'react-native';

import { AppTabBar } from '@/features/navigation/app-tab-bar';
import { SosFab } from '@/features/navigation/sos-fab';
import { useTheme } from '@/theme';

export default function AppLayout() {
  const { colors } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Tabs
        screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.background } }}
        tabBar={(props) => <AppTabBar {...props} />}>
        <Tabs.Screen name="home" />
        <Tabs.Screen name="bibliotheque" />
        <Tabs.Screen name="journal" />
        <Tabs.Screen name="profil" />
      </Tabs>
      {/* Bouton SOS flottant — visible sur les 4 onglets, masqué par les modales. */}
      <SosFab />
    </View>
  );
}
