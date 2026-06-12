/**
 * Tab bar custom EMOLYNX (4 onglets). Brandée : icône Feather, onglet actif en
 * sauge avec un halo doux derrière, libellé sobre. Calme, sans relief agressif.
 */

import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Halo, Icon, type IconName, Text } from '@/components/ui';
import { Layout, Spacing, useTheme } from '@/theme';

/**
 * Sous-ensemble des props fournies par `Tabs` (react-navigation) que cette barre
 * utilise — typé localement pour ne pas dépendre de `@react-navigation/bottom-tabs`.
 */
type TabBarProps = {
  state: { index: number; routes: { key: string; name: string }[] };
  navigation: {
    emit: (event: { type: 'tabPress'; target: string; canPreventDefault: true }) => {
      defaultPrevented: boolean;
    };
    navigate: (name: string) => void;
  };
};

const TABS: Record<string, { label: string; icon: IconName }> = {
  home: { label: 'Accueil', icon: 'home' },
  bibliotheque: { label: 'Bibliothèque', icon: 'headphones' },
  journal: { label: 'Journal', icon: 'edit-3' },
  profil: { label: 'Profil', icon: 'user' },
};

export function AppTabBar({ state, navigation }: TabBarProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flexDirection: 'row',
        height: Layout.tabBarHeight + insets.bottom,
        paddingBottom: insets.bottom,
        backgroundColor: colors.backgroundElevated,
        borderTopWidth: Layout.hairline,
        borderTopColor: colors.border,
      }}>
      {state.routes.map((route, index) => {
        const meta = TABS[route.name];
        if (!meta) return null;
        const focused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
        };

        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={meta.label}
            onPress={onPress}
            style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 4, paddingTop: Spacing.sm }}>
            <View style={{ width: 40, height: 30, alignItems: 'center', justifyContent: 'center' }}>
              {focused ? (
                <Halo color={colors.accent} size={52} intensity={0.5} style={{ position: 'absolute', top: -11, left: -6 }} />
              ) : null}
              <Icon name={meta.icon} size={22} color={focused ? 'accent' : 'textMuted'} />
            </View>
            <Text color={focused ? 'text' : 'textMuted'} numberOfLines={1} style={{ fontSize: 11, lineHeight: 14 }}>
              {meta.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
