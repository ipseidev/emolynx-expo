/**
 * G1 · SOS — choix. Overlay immédiat, hors logique RITUAL : aucune question,
 * aucun slider. 4 outils (contour ocre) + numéros d'urgence cliquables.
 */

import { useRouter } from 'expo-router';
import { Alert, Linking, Pressable, View } from 'react-native';

import { Card, Icon, Screen, Text } from '@/components/ui';
import { SOS_TOOL_ORDER, SOS_TOOLS } from '@/features/sos/sos-tools';
import { Radius, Spacing, useTheme } from '@/theme';

export default function SosChoice() {
  const router = useRouter();
  const { colors } = useTheme();

  // Numéros critiques : on vérifie le support + on prévient si l'appel ne peut pas être lancé.
  const call = async (number: string) => {
    try {
      const supported = await Linking.canOpenURL(`tel:${number}`);
      if (supported) {
        await Linking.openURL(`tel:${number}`);
        return;
      }
    } catch {
      // tombe dans l'alerte ci-dessous
    }
    Alert.alert('Appel impossible', `Le ${number} ne peut pas être appelé depuis cet appareil.`);
  };

  return (
    <Screen scroll padded halo haloColor={colors.sos}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Fermer"
          accessibilityHint="Ferme le SOS et revient à l’app"
          onPress={() => router.dismissAll()}
          hitSlop={12}>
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
        {SOS_TOOL_ORDER.map((id) => {
          const tool = SOS_TOOLS[id];
          return (
            <Pressable
              key={id}
              accessibilityRole="button"
              accessibilityLabel={`${tool.title} — ${tool.meta}`}
              onPress={() => router.push({ pathname: '/sos/[tool]', params: { tool: id } })}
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
          );
        })}
      </View>

      {/* Numéros d'urgence — présents dans les deux modes. */}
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
