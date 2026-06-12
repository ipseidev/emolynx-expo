/**
 * G1 · SOS (version minimale).
 *
 * Accès immédiat, hors logique RITUAL. Les 4 outils guidés arrivent dans la
 * phase SOS dédiée ; ici on pose l'accueil ocre-refuge + les NUMÉROS D'URGENCE
 * cliquables (sécurité, non négociable §6 G1). Aucune question, aucun slider.
 */

import { useRouter } from 'expo-router';
import { Alert, Linking, Pressable, View } from 'react-native';

import { Card, Icon, type IconName, Screen, Text } from '@/components/ui';
import { Radius, Spacing, useTheme } from '@/theme';

type Tool = { id: string; icon: IconName; title: string; meta: string; subtitle: string };

const TOOLS: Tool[] = [
  { id: 'respiration-carree', icon: 'square', title: 'Respiration carrée', meta: '4 temps · 2-3 min', subtitle: 'pour le souffle' },
  { id: 'coherence', icon: 'activity', title: 'Cohérence cardiaque', meta: '5 min · guidée', subtitle: 'rythme régulier, voix douce' },
  { id: '54321', icon: 'eye', title: '5-4-3-2-1', meta: 'ancrage par les sens', subtitle: 'revenir dans le corps' },
  { id: 'decharge', icon: 'wind', title: 'Décharge corporelle', meta: '2-4 min', subtitle: 'bouger pour relâcher' },
];

export default function Sos() {
  const router = useRouter();
  const { colors } = useTheme();

  const openTool = () => Alert.alert('Bientôt', 'Cet outil guidé arrive très vite.');
  const call = (number: string) => Linking.openURL(`tel:${number}`);

  return (
    <Screen scroll padded halo haloColor={colors.sos}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Fermer" onPress={() => router.dismissAll()} hitSlop={12}>
          <Icon name="x" size={22} color="textSecondary" />
        </Pressable>
        <Text variant="mono" style={{ color: colors.sos }} uppercase>
          SOS
        </Text>
      </View>

      <View style={{ gap: Spacing.sm, marginTop: Spacing.sm }}>
        <Text variant="title">Là, tout de suite.</Text>
        <Text variant="bodyLg" color="textSecondary">
          Choisis ce qui te va. Pas de bonne réponse.
        </Text>
      </View>

      <View style={{ gap: Spacing.md }}>
        {TOOLS.map((tool) => (
          <Pressable
            key={tool.id}
            accessibilityRole="button"
            accessibilityLabel={`${tool.title} — ${tool.meta}`}
            onPress={openTool}
            style={({ pressed }) => pressed && { opacity: 0.9 }}>
            <Card tone="sos">
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.lg }}>
                <View
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: Radius.md,
                    borderCurve: 'continuous',
                    borderWidth: 1.5,
                    borderColor: colors.sos,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <Icon name={tool.icon} size={20} tint={colors.sos} />
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text variant="bodyLg">{tool.title}</Text>
                  <Text variant="mono" color="textMuted" uppercase>
                    {tool.meta}
                  </Text>
                  <Text variant="bodySm" color="textMuted">
                    {tool.subtitle}
                  </Text>
                </View>
                <Icon name="chevron-right" size={20} color="textMuted" />
              </View>
            </Card>
          </Pressable>
        ))}
      </View>

      {/* Numéros d'urgence — présents dans les deux modes (sécurité). */}
      <View style={{ gap: Spacing.sm, marginTop: Spacing.sm }}>
        <Text variant="bodySm" color="textSecondary">
          Si c’est plus grave qu’un coup dur :
        </Text>
        <View style={{ flexDirection: 'row', gap: Spacing.md }}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Appeler le 3114"
            onPress={() => call('3114')}
            style={({ pressed }) => [{ flex: 1 }, pressed && { opacity: 0.85 }]}>
            <Card tone="sos" padded>
              <Text variant="heading" style={{ color: colors.sos }}>
                3114
              </Text>
              <Text variant="bodySm" color="textMuted">
                souffrance psychique · 24/7
              </Text>
            </Card>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Appeler le 15"
            onPress={() => call('15')}
            style={({ pressed }) => [{ flex: 1 }, pressed && { opacity: 0.85 }]}>
            <Card tone="sos" padded>
              <Text variant="heading" style={{ color: colors.sos }}>
                15
              </Text>
              <Text variant="bodySm" color="textMuted">
                urgence vitale
              </Text>
            </Card>
          </Pressable>
        </View>
      </View>

      <View style={{ height: Spacing.xl }} />
    </Screen>
  );
}
