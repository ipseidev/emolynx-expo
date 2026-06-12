/**
 * A1 · Splash — entrée de l'app.
 * Marque + promesse, deux portes : commencer / déjà un compte.
 */

import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { Button, Halo, Keyword, Screen, Text } from '@/components/ui';
import { FontFamily, Spacing, useTheme } from '@/theme';

export default function Splash() {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <Screen padded>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: Spacing.xl }}>
        <View style={{ width: 140, height: 140, alignItems: 'center', justifyContent: 'center' }}>
          <Halo
            color={colors.accent}
            size={184}
            intensity={0.5}
            breathing
            style={{ position: 'absolute', top: -22, left: -22 }}
          />
          <Text style={{ fontFamily: FontFamily.serifItalic, fontSize: 56, color: colors.text }}>
            e
          </Text>
        </View>
        <Text variant="title">Emolynx</Text>
      </View>

      <View style={{ gap: Spacing.md, paddingBottom: Spacing.sm }}>
        <Text variant="title" center>
          Un espace à toi, <Keyword>sans jugement</Keyword>.
        </Text>
        <Text variant="bodyLg" color="textSecondary" center>
          Soutenir celles et ceux qui soutiennent.
        </Text>

        <View style={{ gap: Spacing.sm, marginTop: Spacing.xl }}>
          <Button title="Commencer" size="lg" fullWidth onPress={() => router.push('/carousel')} />
          <Button
            variant="ghost"
            title="J'ai déjà un compte"
            fullWidth
            onPress={() => router.push('/pseudo')}
          />
        </View>
      </View>
    </Screen>
  );
}
