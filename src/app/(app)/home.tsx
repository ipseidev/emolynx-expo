/**
 * B1 · Accueil.
 *
 * Salutation contextuelle (heure seule), suggestion du moment (+ refresh),
 * reprise de séance si interrompue, grille Explorer. Footer de réassurance
 * repris de B2 (aucune notif par défaut).
 *
 * « Écouter » / « Reprendre » lanceront le parcours de séance (rituel → lecteur)
 * quand il existera — pour l'instant ils mènent à la Bibliothèque.
 */

import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';

import { Card, Icon, PlayButton, Screen, Text } from '@/components/ui';
import { type AudioCategory, CATEGORY_META, durationText, getTrackById } from '@/data/catalog';
import { formatClock, getGreeting, getMomentLabel, getMomentPhrase } from '@/lib/greeting';
import { launchLongSession, launchTrack, resumePlayback } from '@/lib/session-launch';
import { suggestionCandidates } from '@/lib/suggestion';
import { usePlaybackStore, useSettingsStore } from '@/stores';
import { EmotionColors, Spacing, type ThemeColors, useTheme } from '@/theme';

const EXPLORE_ORDER: AudioCategory[] = ['court', 'long', 'programme', 'son'];

const TILE_TINT: Record<AudioCategory, (c: ThemeColors) => string> = {
  court: (c) => c.accent,
  long: () => EmotionColors.triste,
  programme: () => EmotionColors.serein,
  son: () => EmotionColors.fatigue,
};

function formatPosition(sec: number): string {
  const mm = Math.floor(sec / 60);
  const ss = String(Math.floor(sec % 60)).padStart(2, '0');
  return `${mm}:${ss}`;
}

function ExploreTile({ category, onPress }: { category: AudioCategory; onPress: () => void }) {
  const { colors } = useTheme();
  const meta = CATEGORY_META[category];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${meta.label} — ${meta.explore}`}
      onPress={onPress}
      style={({ pressed }) => [{ width: '48%' }, pressed && { opacity: 0.85 }]}>
      <Card haloColor={TILE_TINT[category](colors)} style={{ minHeight: 116 }}>
        <View style={{ gap: Spacing.xs }}>
          <Text variant="bodyLg">{meta.label}</Text>
          <Text variant="mono" color="textMuted" uppercase>
            {meta.explore}
          </Text>
        </View>
      </Card>
    </Pressable>
  );
}

export default function Home() {
  const router = useRouter();
  const pseudo = useSettingsStore((s) => s.pseudo);
  const resume = usePlaybackStore((s) => s.resume);

  const candidates = useMemo(() => suggestionCandidates(), []);
  const [suggIndex, setSuggIndex] = useState(0);
  const suggestion = candidates.length > 0 ? candidates[suggIndex % candidates.length] : undefined;
  const resumeTrack = resume ? getTrackById(resume.trackId) : undefined;

  return (
    <Screen scroll padded>
      <View style={{ gap: Spacing.xs }}>
        <Text variant="mono" color="textMuted" uppercase>
          {`${formatClock()} · ${getMomentLabel()}`}
        </Text>
        <Text variant="display">
          {pseudo ? `${getGreeting()}, ${pseudo}.` : `${getGreeting()}.`}
        </Text>
      </View>

      {suggestion ? (
        <Card>
          <View style={{ gap: Spacing.md }}>
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text variant="mono" color="textMuted" uppercase>
                {`Suggestion ${getMomentPhrase()}`}
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Une autre suggestion"
                onPress={() => setSuggIndex((i) => i + 1)}
                hitSlop={10}
                style={({ pressed }) => pressed && { opacity: 0.6 }}>
                <Icon name="refresh-cw" size={18} color="textSecondary" />
              </Pressable>
            </View>
            <Text variant="heading">{suggestion.title}</Text>
            <Text variant="bodySm" color="textMuted">
              {`${suggestion.format} · ${durationText(suggestion)}`}
            </Text>
            <View
              style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md, marginTop: Spacing.xs }}>
              <PlayButton onPress={() => launchTrack(suggestion)} />
              <Text variant="bodyLg">Écouter</Text>
            </View>
          </View>
        </Card>
      ) : null}

      {resumeTrack && resume ? (
        <Card>
          <View style={{ gap: Spacing.md }}>
            <Text variant="mono" color="textMuted" uppercase>
              Reprendre où tu en étais
            </Text>
            <Text variant="heading">{resumeTrack.title}</Text>
            <Text variant="bodySm" color="textMuted">
              {`Reprise à ${formatPosition(resume.positionSec)} · ${durationText(resumeTrack)}`}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md, marginTop: Spacing.xs }}>
              <PlayButton onPress={() => resumePlayback()} />
              <Text variant="bodyLg">Reprendre</Text>
            </View>
          </View>
        </Card>
      ) : null}

      <View style={{ gap: Spacing.md, marginTop: Spacing.xs }}>
        <Text variant="mono" color="textMuted" uppercase>
          Explorer
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md, justifyContent: 'space-between' }}>
          {EXPLORE_ORDER.map((cat) => (
            <ExploreTile
              key={cat}
              category={cat}
              onPress={() =>
                cat === 'long'
                  ? launchLongSession()
                  : router.push({ pathname: '/bibliotheque/category/[id]', params: { id: cat } })
              }
            />
          ))}
        </View>
      </View>

      <Text variant="bodySm" color="textMuted" center style={{ marginTop: Spacing.lg }}>
        Aucune notification activée. Tu décides quand tu reviens.
      </Text>

      <View style={{ height: Spacing.xl }} />
    </Screen>
  );
}
