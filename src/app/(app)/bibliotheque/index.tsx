/**
 * C1 · Bibliothèque. Bloc SOS en tête (redondant volontaire avec le bouton
 * flottant), 4 catégories, lien « Mes séances ». Copys corrigées (§11 q.7).
 */

import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Card, Icon, Screen, Text } from '@/components/ui';
import { type AudioCategory, CATEGORY_META, countByCategory } from '@/data/catalog';
import { launchLongSession } from '@/lib/session-launch';
import { EmotionColors, Spacing, type ThemeColors, useTheme } from '@/theme';

const ORDER: AudioCategory[] = ['court', 'long', 'programme', 'son'];
const TINT: Record<AudioCategory, (c: ThemeColors) => string> = {
  court: (c) => c.accent,
  long: () => EmotionColors.triste,
  programme: () => EmotionColors.serein,
  son: () => EmotionColors.fatigue,
};

export default function Bibliotheque() {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <Screen scroll padded>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: Spacing.md }}>
        <Text variant="title" style={{ flex: 1 }}>
          Quel audio te ferait du bien ?
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Mes séances"
          onPress={() => router.push('/bibliotheque/seances')}
          hitSlop={8}
          style={({ pressed }) => [{ paddingBottom: Spacing.xs }, pressed && { opacity: 0.7 }]}>
          <Text variant="label" color="textSecondary">
            Mes séances ›
          </Text>
        </Pressable>
      </View>

      {/* Bloc SOS en tête (point d'accès redondant volontaire). */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="SOS — j’ai besoin d’aide maintenant"
        onPress={() => router.push('/sos')}
        style={({ pressed }) => pressed && { opacity: 0.9 }}>
        <Card tone="sos">
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.lg }}>
            <View style={{ flex: 1, gap: Spacing.xs }}>
              <Text variant="mono" style={{ color: colors.sos }} uppercase>
                SOS · 4-6 min
              </Text>
              <Text variant="heading">J’ai besoin d’aide maintenant.</Text>
            </View>
            <Icon name="chevron-right" size={22} tint={colors.sos} />
          </View>
        </Card>
      </Pressable>

      {/* Catégories */}
      <View style={{ gap: Spacing.md }}>
        {ORDER.map((cat) => {
          const meta = CATEGORY_META[cat];
          const count = countByCategory(cat);
          // « Audios longs » : pas de liste, on entre directement dans le questionnaire.
          const isLong = cat === 'long';
          const sub = isLong
            ? `Sur mesure · ${meta.explore}`
            : `${count} audio${count > 1 ? 's' : ''} · ${meta.explore}`;
          return (
            <Pressable
              key={cat}
              accessibilityRole="button"
              accessibilityLabel={isLong ? `${meta.label} — sur mesure` : `${meta.label} — ${count} audio${count > 1 ? 's' : ''}`}
              onPress={() =>
                isLong
                  ? launchLongSession()
                  : router.push({ pathname: '/bibliotheque/category/[id]', params: { id: cat } })
              }
              style={({ pressed }) => pressed && { opacity: 0.9 }}>
              <Card haloColor={TINT[cat](colors)}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.lg }}>
                  <View style={{ flex: 1, gap: Spacing.xs }}>
                    <Text variant="heading">{meta.label}</Text>
                    <Text variant="body" color="textSecondary">
                      {meta.tagline}
                    </Text>
                    <Text variant="mono" color="textMuted" uppercase>
                      {sub}
                    </Text>
                  </View>
                  <Icon name="chevron-right" size={22} color="textMuted" />
                </View>
              </Card>
            </Pressable>
          );
        })}
      </View>

      <Text variant="bodySm" color="textMuted" center style={{ marginTop: Spacing.sm }}>
        Les contes hypnotiques arriveront plus tard.
      </Text>

      <View style={{ height: Spacing.xl }} />
    </Screen>
  );
}
