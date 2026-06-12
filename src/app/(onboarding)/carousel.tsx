/**
 * A2 · Carrousel — 5 slides présentant l'app. « Passer » toujours visible.
 * Copys à confirmer contre les maquettes validées (la spec n'en fige qu'une partie).
 */

import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  Pressable,
  ScrollView,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Halo, Icon, ProgressDots, Text } from '@/components/ui';
import { EmotionColors, Layout, Spacing, useTheme } from '@/theme';

type Slide = { kicker: string; title: string; body: string; tint: (c: ReturnType<typeof useTheme>['colors']) => string };

const SLIDES: Slide[] = [
  {
    kicker: 'Les audios',
    title: 'Des audios pour souffler.',
    body: 'Hypnoses brèves et relaxations guidées. Un fond sonore binaural, si tu veux.',
    tint: (c) => c.accent,
  },
  {
    kicker: 'La boîte SOS',
    title: 'Un refuge, tout de suite.',
    body: 'Quatre outils d’urgence, accessibles en un geste, quand ça déborde.',
    // Slide SOS : token sémantique SOS (ocre), pas le token d'état émotionnel.
    tint: (c) => c.sos,
  },
  {
    kicker: 'Le journal',
    title: 'Pose ce que tu portes.',
    body: 'Un espace d’écriture qui ne quitte jamais ton téléphone. Pour toi seul·e.',
    tint: () => EmotionColors.fatigue,
  },
  {
    kicker: 'Le rituel',
    title: 'Avant, et après.',
    body: 'Quelques instants pour accueillir ton état — et le retrouver apaisé.',
    tint: () => EmotionColors.agite,
  },
  {
    kicker: 'L’anonymat',
    title: 'Personne ne te surveille.',
    body: 'Pas de nom, pas d’email. Ton activité reste anonyme, toujours.',
    tint: (c) => c.accent,
  },
];

export default function Carousel() {
  const router = useRouter();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const scrollRef = useRef<ScrollView>(null);
  const [index, setIndex] = useState(0);

  const isLast = index === SLIDES.length - 1;

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const next = Math.round(e.nativeEvent.contentOffset.x / width);
    if (next !== index) setIndex(next);
  };

  const onNext = () => {
    if (isLast) {
      router.push('/pseudo');
    } else {
      scrollRef.current?.scrollTo({ x: width * (index + 1), animated: true });
      setIndex(index + 1);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* « Passer » persistant */}
      <View
        style={{
          paddingTop: insets.top + Spacing.sm,
          paddingHorizontal: Layout.screenPadding,
          flexDirection: 'row',
          justifyContent: 'flex-end',
        }}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/pseudo')}
          style={({ pressed }) => [
            { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, padding: Spacing.sm },
            pressed && { opacity: 0.7 },
          ]}>
          <Text variant="mono" color="textSecondary" uppercase>
            Passer
          </Text>
          <Icon name="arrow-right" size={14} color="textSecondary" />
        </Pressable>
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScrollEnd}
        style={{ flex: 1 }}>
        {SLIDES.map((slide, i) => (
          <View
            key={slide.kicker}
            style={{
              width,
              paddingHorizontal: Layout.screenPadding,
              alignItems: 'center',
              justifyContent: 'center',
              gap: Spacing.xl,
            }}>
            <View style={{ width: 200, height: 200, alignItems: 'center', justifyContent: 'center' }}>
              <Halo color={slide.tint(colors)} size={260} intensity={0.6} breathing={i === index} />
            </View>
            <View style={{ gap: Spacing.md, alignItems: 'center' }}>
              <Text variant="mono" color="textMuted" uppercase>
                {slide.kicker}
              </Text>
              <Text variant="title" center>
                {slide.title}
              </Text>
              <Text variant="bodyLg" color="textSecondary" center>
                {slide.body}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View
        style={{
          paddingHorizontal: Layout.screenPadding,
          paddingBottom: insets.bottom + Spacing.lg,
          gap: Spacing.xl,
          alignItems: 'center',
        }}>
        <ProgressDots count={SLIDES.length} activeIndex={index} />
        <Button
          title={isLast ? 'Créer mon espace' : 'Continuer'}
          size="lg"
          fullWidth
          onPress={onNext}
        />
      </View>
    </View>
  );
}
