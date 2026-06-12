/**
 * A5 · Premier accueil — variante de B1 avec un audio de démarrage suggéré.
 * Toute action ici termine l'onboarding et entre dans l'app.
 */

import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Button, Card, Icon, Screen, Text } from '@/components/ui';
import { getGreeting, getMomentLabel } from '@/lib/greeting';
import { useSettingsStore } from '@/stores';
import { Radius, Spacing, useTheme } from '@/theme';

export default function Welcome() {
  const router = useRouter();
  const { colors } = useTheme();
  const pseudo = useSettingsStore((s) => s.pseudo);
  const setOnboardingCompleted = useSettingsStore((s) => s.setOnboardingCompleted);

  const greeting = getGreeting();
  const moment = getMomentLabel();

  const finish = (href: '/home' | '/bibliotheque' | '/journal') => {
    setOnboardingCompleted(true);
    router.replace(href);
  };

  return (
    <Screen padded>
      <View style={{ gap: Spacing.sm }}>
        <Text variant="mono" color="textMuted" uppercase>
          {`Bienvenue · ${moment}`}
        </Text>
        <Text variant="display">{pseudo ? `${greeting}, ${pseudo}.` : `${greeting}.`}</Text>
      </View>

      {/* TODO(audio) : lancer réellement l'audio suggéré quand le lecteur existera. */}
      <Card style={{ marginTop: Spacing.xl }}>
        <View style={{ gap: Spacing.md }}>
          <Text variant="mono" color="textMuted" uppercase>
            Pour commencer
          </Text>
          <Text variant="heading">Un premier audio, 10 minutes pour souffler.</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => finish('/home')}
            style={({ pressed }) => [
              { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, marginTop: Spacing.xs },
              pressed && { opacity: 0.8 },
            ]}>
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: Radius.pill,
                backgroundColor: colors.accent,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Icon name="play" size={20} tint={colors.textOnAccent} />
            </View>
            <Text variant="bodyLg">Hypnose brève — 10 min</Text>
          </Pressable>
        </View>
      </Card>

      <View style={{ flex: 1 }} />

      <View style={{ gap: Spacing.md }}>
        <Text variant="mono" color="textMuted" uppercase>
          Tu peux aussi
        </Text>
        <Button
          variant="secondary"
          title="Explorer la bibliothèque"
          fullWidth
          onPress={() => finish('/bibliotheque')}
        />
        <Button variant="ghost" title="Ouvrir le journal" fullWidth onPress={() => finish('/journal')} />
      </View>
    </Screen>
  );
}
