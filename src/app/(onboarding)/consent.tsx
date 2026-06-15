/**
 * A4 · Consentement — ce que l'app voit / ne voit pas.
 * Copys ajustés (§11 q.7) : « te proposer ce qui te convient », plus de
 * promesse de composition sur mesure.
 *
 * Note design : l'icône du 3ᵉ bloc reste en sauge — l'ocre est réservé au SOS
 * (§4.2), on s'écarte donc volontairement de la teinte de la maquette.
 */

import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { Pressable, View } from 'react-native';

import { Button, Halo, Icon, type IconName, Keyword, Screen, Text } from '@/components/ui';
import { Spacing, useTheme } from '@/theme';

// TODO(backend) : URL réelle de la politique de confidentialité.
const PRIVACY_URL = 'https://emolynx.app/confidentialite';

const BLOCKS: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'check-circle',
    title: 'Ce que tu déposes te revient',
    body: 'Tes réponses nous aident à te proposer des contenus adaptés à tes besoins.',
  },
  {
    icon: 'check-circle',
    title: 'Tendances anonymes et globales',
    body: 'Seuls des chiffres agrégés et anonymes peuvent remonter à ta structure. Jamais toi.',
  },
  {
    icon: 'eye-off',
    title: 'Aucune surveillance',
    body: 'Personne dans ta structure ne peut t’identifier, ni lire ce que tu écris.',
  },
];

export default function Consent() {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <Screen scroll padded contentStyle={{ gap: Spacing.xxl }}>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.back()}
        hitSlop={8}
        style={({ pressed }) => [
          { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, alignSelf: 'flex-start' },
          pressed && { opacity: 0.7 },
        ]}>
        <Icon name="chevron-left" size={20} color="textSecondary" />
        <Text variant="mono" color="textSecondary" uppercase>
          Retour
        </Text>
      </Pressable>

      {/* Illustration cadenas + clé */}
      <View style={{ height: 120, alignItems: 'center', justifyContent: 'center' }}>
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Halo color={colors.accent} size={200} intensity={0.4} />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
          <Icon name="lock" size={40} color="text" />
          <Icon name="key" size={26} color="identity" />
        </View>
      </View>

      <Text variant="title">
        Ce que l’app voit, <Keyword>et ce qu’elle ne voit pas</Keyword>.
      </Text>

      <View style={{ gap: Spacing.xl }}>
        {BLOCKS.map((block) => (
          <View key={block.title} style={{ flexDirection: 'row', gap: Spacing.md }}>
            <View style={{ paddingTop: 2 }}>
              <Icon name={block.icon} size={22} color="accent" />
            </View>
            <View style={{ flex: 1, gap: Spacing.xs }}>
              <Text variant="bodyLg">{block.title}</Text>
              <Text variant="body" color="textSecondary">
                {block.body}
              </Text>
            </View>
          </View>
        ))}
      </View>

      <View style={{ gap: Spacing.md, marginTop: Spacing.sm }}>
        <Button title="J’ai compris" size="lg" fullWidth onPress={() => router.push('/welcome')} />
        <Pressable
          accessibilityRole="link"
          onPress={() => WebBrowser.openBrowserAsync(PRIVACY_URL)}
          style={({ pressed }) => [{ alignSelf: 'center', padding: Spacing.sm }, pressed && { opacity: 0.7 }]}>
          <Text variant="bodySm" color="textMuted">
            Lire la version complète
          </Text>
        </Pressable>
      </View>
    </Screen>
  );
}
