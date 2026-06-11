/**
 * Vitrine du design system EMOLYNX (écran temporaire de référence).
 * Sera remplacé par l'accueil B1 quand on construira les écrans applicatifs.
 */

import { View } from 'react-native';

import { Button, Card, Chip, Halo, Keyword, Screen, Text } from '@/components/ui';
import { EmotionColors, Palette, Radius, Spacing, type ThemePreference, useTheme } from '@/theme';

const BRAND_SWATCHES: { name: string; hex: string }[] = [
  { name: 'Nuit', hex: Palette.nuit },
  { name: 'Encre', hex: Palette.encre },
  { name: 'Blanc cassé', hex: Palette.blancCasse },
  { name: 'Sauge', hex: Palette.sauge },
  { name: 'Sauge clair', hex: Palette.saugeClair },
  { name: 'Ocre', hex: Palette.ocre },
];

const PREFS: { value: ThemePreference; label: string }[] = [
  { value: 'system', label: 'Système' },
  { value: 'light', label: 'Clair' },
  { value: 'dark', label: 'Sombre' },
];

function SectionTitle({ kicker, children }: { kicker: string; children: string }) {
  return (
    <View style={{ gap: Spacing.xs, marginTop: Spacing.sm }}>
      <Text variant="mono" color="textMuted" uppercase>
        {kicker}
      </Text>
      <Text variant="heading">{children}</Text>
    </View>
  );
}

export default function DesignSystemScreen() {
  const { colors, preference, setPreference } = useTheme();

  return (
    <Screen scroll>
      {/* En-tête */}
      <View style={{ gap: Spacing.sm }}>
        <Text variant="mono" color="textMuted" uppercase>
          Emolynx · Design system
        </Text>
        <Text variant="display">
          Un espace à toi, <Keyword>sans jugement</Keyword>.
        </Text>
        <Text variant="bodyLg" color="textSecondary">
          Soutenir celles et ceux qui soutiennent.
        </Text>
      </View>

      {/* Bascule de thème */}
      <View style={{ flexDirection: 'row', gap: Spacing.sm, flexWrap: 'wrap' }}>
        {PREFS.map((p) => (
          <Chip
            key={p.value}
            label={p.label}
            selected={preference === p.value}
            onPress={() => setPreference(p.value)}
          />
        ))}
      </View>

      {/* Couleurs */}
      <SectionTitle kicker="Palette">Couleurs d'identité</SectionTitle>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md }}>
        {BRAND_SWATCHES.map((s) => (
          <View key={s.name} style={{ width: 96, gap: Spacing.xs }}>
            <View
              style={{
                height: 64,
                borderRadius: Radius.md,
                borderCurve: 'continuous',
                backgroundColor: s.hex,
                borderWidth: 1,
                borderColor: colors.border,
              }}
            />
            <Text variant="bodySm">{s.name}</Text>
            <Text variant="monoSm" color="textMuted">
              {s.hex}
            </Text>
          </View>
        ))}
      </View>

      <SectionTitle kicker="Ressentir">Halos des états émotionnels</SectionTitle>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.lg, alignItems: 'center' }}>
        {Object.entries(EmotionColors).map(([id, hex]) => (
          <View key={id} style={{ width: 72, height: 72, alignItems: 'center', justifyContent: 'center' }}>
            <Halo color={hex} size={88} intensity={0.7} style={{ position: 'absolute', top: -8, left: -8 }} />
            <Text variant="monoSm" color="textSecondary" uppercase>
              {id}
            </Text>
          </View>
        ))}
      </View>

      {/* Typographie */}
      <SectionTitle kicker="Typographie">Spectral · Hanken · IBM Plex Mono</SectionTitle>
      <Card>
        <View style={{ gap: Spacing.md }}>
          <Text variant="display">Display — Spectral</Text>
          <Text variant="title">Titre — Spectral</Text>
          <Text variant="heading">Sous-titre — Spectral medium</Text>
          <Text variant="bodyLg">
            Texte courant accentué en Hanken Grotesk, avec un <Keyword>mot-clé</Keyword> en
            italique ocre.
          </Text>
          <Text variant="body" color="textSecondary">
            Texte courant secondaire. Sobre, grave-lumineux, jamais wellness ni culpabilisant.
          </Text>
          <Text variant="quote" color="textSecondary">
            « Pose ce que tu veux. Ou rien. »
          </Text>
          <Text variant="mono" color="textMuted" uppercase>
            Rituel · Avant · 1/6
          </Text>
        </View>
      </Card>

      {/* Halo respirant */}
      <SectionTitle kicker="Mouvement">Halo respirant (~6s)</SectionTitle>
      <View style={{ height: 200, alignItems: 'center', justifyContent: 'center' }}>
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
          <Halo color={colors.accent} size={220} intensity={0.55} breathing />
        </View>
        <Text variant="mono" color="textSecondary" uppercase>
          Souffle
        </Text>
      </View>

      {/* Boutons */}
      <SectionTitle kicker="Composants">Boutons</SectionTitle>
      <View style={{ gap: Spacing.md }}>
        <Button title="Commencer" variant="primary" fullWidth />
        <Button title="J'ai déjà un compte" variant="secondary" fullWidth />
        <Button title="Passer" variant="ghost" fullWidth />
        <Button title="J'ai besoin d'aide maintenant" variant="sos" fullWidth />
      </View>

      {/* Cartes */}
      <SectionTitle kicker="Composants">Cartes</SectionTitle>
      <Card>
        <View style={{ gap: Spacing.xs }}>
          <Text variant="mono" color="textMuted" uppercase>
            Suggestion du soir
          </Text>
          <Text variant="heading">Un premier audio, 10 minutes pour souffler</Text>
          <Text variant="body" color="textSecondary">
            Halo organique discret en fond, coins arrondis généreux.
          </Text>
        </View>
      </Card>
      <Card tone="sos">
        <View style={{ gap: Spacing.xs }}>
          <Text variant="mono" style={{ color: colors.sos }} uppercase>
            SOS · 4-6 min
          </Text>
          <Text variant="heading">J'ai besoin d'aide maintenant.</Text>
          <Text variant="body" color="textSecondary">
            Contour ocre réservé. Accessible en 1 tap depuis partout.
          </Text>
        </View>
      </Card>

      <View style={{ height: Spacing.giant }} />
    </Screen>
  );
}
