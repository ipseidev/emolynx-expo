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

import { Button, Halo, Icon, ProgressDots, Sheet, Text } from '@/components/ui';
import { EmotionColors, Layout, Radius, Spacing, useTheme } from '@/theme';

type Slide = { kicker: string; title: string; body: string; tint: (c: ReturnType<typeof useTheme>['colors']) => string };

const SLIDES: Slide[] = [
  {
    kicker: 'Les audios',
    title: 'Des audios pour souffler.',
    body: 'Hypnose brève, relaxation guidée, séances personnalisées et sonothérapie. Fond binaural en option sur l’hypnose et la relaxation.',
    tint: (c) => c.accent,
  },
  {
    kicker: 'La boîte SOS',
    title: 'Un refuge, tout de suite.',
    body: 'Des outils d’urgence accessibles en un geste grâce au bouton SOS, pour les moments où ça déborde.',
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
    body: 'Un rituel avant et après chaque audio pour accompagner et consolider ton état.',
    tint: () => EmotionColors.agite,
  },
  {
    kicker: 'Les notifications',
    title: 'À ton rythme, jamais le nôtre.',
    body: 'Quelques mots doux, au bon moment — et tu peux les désactiver à tout moment dans les réglages.',
    tint: (c) => c.identity,
  },
  {
    kicker: 'L’anonymat',
    title: 'Personne ne te surveille.',
    body: 'Pas de nom, pas d’email. Ton activité reste anonyme, toujours.',
    tint: (c) => c.accent,
  },
];

/** Texte complet de la feuille « + d'info » du slide Rituel. */
const RITUAL_METHOD = [
  'La méthode RITUAL structure chaque séance en plusieurs étapes, avant et après l’audio.',
  'Le moment « avant » prépare ton état intérieur et oriente l’expérience.',
  'Le moment « après » est essentiel : il aide à intégrer les effets de la séance et à stabiliser les bienfaits dans le temps.',
  'Ces étapes font partie intégrante du processus thérapeutique et permettent aussi de mieux comprendre ton évolution.',
];

export default function Carousel() {
  const router = useRouter();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const scrollRef = useRef<ScrollView>(null);
  const [index, setIndex] = useState(0);
  const [methodOpen, setMethodOpen] = useState(false);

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

              {/* Rituel : « en savoir plus » -> feuille « La méthode RITUAL ». */}
              {slide.kicker === 'Le rituel' ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="En savoir plus sur la méthode RITUAL"
                  onPress={() => setMethodOpen(true)}
                  hitSlop={8}
                  style={({ pressed }) => [
                    { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, paddingVertical: Spacing.xs },
                    pressed && { opacity: 0.7 },
                  ]}>
                  <Icon name="info" size={16} color="accent" />
                  <Text variant="label" color="accent">
                    En savoir plus
                  </Text>
                </Pressable>
              ) : null}

              {/* Notifications : aperçu d'une notification (opt-in, désactivable). */}
              {slide.kicker === 'Les notifications' ? (
                <View
                  style={{
                    alignSelf: 'stretch',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: Spacing.md,
                    marginTop: Spacing.sm,
                    padding: Spacing.md,
                    borderRadius: Radius.lg,
                    borderCurve: 'continuous',
                    backgroundColor: colors.surface,
                    borderWidth: 1,
                    borderColor: colors.border,
                  }}>
                  <View
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: Radius.sm,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: colors.surfaceMuted,
                    }}>
                    <Icon name="bell" size={18} color="identity" />
                  </View>
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text variant="label">Emolynx</Text>
                    <Text variant="bodySm" color="textSecondary" numberOfLines={2}>
                      Un petit moment pour toi ? Ta séance t’attend.
                    </Text>
                  </View>
                  <Text variant="monoSm" color="textMuted" uppercase>
                    maint.
                  </Text>
                </View>
              ) : null}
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

      <Sheet visible={methodOpen} onClose={() => setMethodOpen(false)} kicker="Le rituel" title="La méthode RITUAL">
        {RITUAL_METHOD.map((p) => (
          <Text key={p} variant="body" color="textSecondary">
            {p}
          </Text>
        ))}
      </Sheet>
    </View>
  );
}
