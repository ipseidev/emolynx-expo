/**
 * D2 · Lecteur plein écran. Immersif, forcé en thème sombre (référence).
 * Sphère-halo respirante + arc de progression, contrôles -15/play/+15, toggle
 * binaural, swipe-down pour réduire. Mode « continu » (sons) sans arc de fin.
 */

import { Pressable, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Halo, Icon, IntensitySlider, PlayButton, Text } from '@/components/ui';
import { BinauralToggle } from '@/features/player/binaural-toggle';
import { ProgressArc } from '@/features/player/progress-arc';
import { CATEGORY_META, getTrackById } from '@/data/catalog';
import { formatRemaining, formatTime } from '@/lib/audio-format';
import { usePlayerStore } from '@/stores';
import { Duration, Ease, Layout, Spacing, ThemeScope, useTheme } from '@/theme';
import { withAlpha } from '@/theme/color-utils';

const SPHERE = 248;

function PlayerFullContent() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const trackId = usePlayerStore((s) => s.sessionTrackId);
  const sessionMode = usePlayerStore((s) => s.sessionMode);
  const position = usePlayerStore((s) => s.positionSec);
  const duration = usePlayerStore((s) => s.durationSec);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const isContinuous = usePlayerStore((s) => s.isContinuous);
  const isFallback = usePlayerStore((s) => s.isFallback);
  const binauralOn = usePlayerStore((s) => s.binauralOn);
  const binauralVolume = usePlayerStore((s) => s.binauralVolume);
  const toggle = usePlayerStore((s) => s.toggle);
  const seekBy = usePlayerStore((s) => s.seekBy);
  const setBinaural = usePlayerStore((s) => s.setBinaural);
  const setBinauralVolume = usePlayerStore((s) => s.setBinauralVolume);
  const minimize = usePlayerStore((s) => s.minimize);
  const stop = usePlayerStore((s) => s.stop);

  const ty = useSharedValue(0);
  const pan = Gesture.Pan()
    .activeOffsetY(12)
    .onUpdate((e) => {
      ty.value = Math.max(0, e.translationY);
    })
    .onEnd((e) => {
      if (e.translationY > 120) {
        runOnJS(minimize)();
      }
      ty.value = withTiming(0, { duration: Duration.fast, easing: Ease.exit });
    });
  const dragStyle = useAnimatedStyle(() => ({ transform: [{ translateY: ty.value }] }));

  const track = trackId ? getTrackById(trackId) : undefined;
  if (!track) return null;

  const progress = isContinuous || duration <= 0 ? 0 : position / duration;
  const showArc = !isContinuous;

  return (
    <Animated.View
      style={[
        { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: colors.background },
        dragStyle,
      ]}>
      <GestureDetector gesture={pan}>
        <View
          style={{
            flex: 1,
            paddingTop: insets.top + Spacing.sm,
            paddingBottom: insets.bottom + Spacing.xl,
            paddingHorizontal: Layout.screenPadding,
          }}>
          {/* Header */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Pressable accessibilityRole="button" accessibilityLabel="Réduire" onPress={minimize} hitSlop={12}>
              <Icon name="chevron-down" size={26} color="textSecondary" />
            </Pressable>
            <Text variant="mono" color="textMuted" uppercase>
              {CATEGORY_META[track.category].label}
            </Text>
            {sessionMode === 'son' ? (
              <Pressable accessibilityRole="button" accessibilityLabel="Terminer" onPress={stop} hitSlop={12}>
                <Icon name="x" size={22} color="textSecondary" />
              </Pressable>
            ) : (
              <View style={{ width: 26 }} />
            )}
          </View>

          {/* Sphère + titre */}
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: Spacing.huge }}>
            <View style={{ width: SPHERE, height: SPHERE, alignItems: 'center', justifyContent: 'center' }}>
              <View
                pointerEvents="none"
                style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
                <Halo color={colors.accent} size={236} intensity={0.6} breathing />
              </View>
              {showArc ? (
                <View style={{ position: 'absolute' }}>
                  <ProgressArc
                    progress={progress}
                    size={SPHERE}
                    color={colors.accent}
                    trackColor={withAlpha(colors.text, 0.12)}
                  />
                </View>
              ) : null}
            </View>
            <Text variant="title" center>
              {track.title}
            </Text>
          </View>

          {/* Progression + temps */}
          {showArc ? (
            <View style={{ gap: Spacing.sm }}>
              <View style={{ height: 4, borderRadius: 2, backgroundColor: withAlpha(colors.text, 0.14) }}>
                <View
                  style={{
                    height: 4,
                    borderRadius: 2,
                    width: `${Math.max(0, Math.min(1, progress)) * 100}%`,
                    backgroundColor: colors.accent,
                  }}
                />
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text variant="mono" color="textMuted" style={{ fontVariant: ['tabular-nums'] }}>
                  {formatTime(position)}
                </Text>
                <Text variant="mono" color="textMuted" style={{ fontVariant: ['tabular-nums'] }}>
                  {formatRemaining(position, duration)}
                </Text>
              </View>
            </View>
          ) : (
            <View style={{ alignItems: 'center' }}>
              <Text variant="mono" color="textMuted" style={{ fontVariant: ['tabular-nums'] }}>
                {formatTime(position)}
              </Text>
            </View>
          )}

          {/* Contrôles */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: Spacing.xxl,
              marginTop: Spacing.xl,
            }}>
            {showArc ? (
              <Pressable accessibilityRole="button" accessibilityLabel="Reculer de 15 secondes" onPress={() => seekBy(-15)} hitSlop={12}>
                <Icon name="rotate-ccw" size={26} color="textSecondary" />
              </Pressable>
            ) : null}
            <PlayButton size={72} icon={isPlaying ? 'pause' : 'play'} onPress={toggle} />
            {showArc ? (
              <Pressable accessibilityRole="button" accessibilityLabel="Avancer de 15 secondes" onPress={() => seekBy(15)} hitSlop={12}>
                <Icon name="rotate-cw" size={26} color="textSecondary" />
              </Pressable>
            ) : null}
          </View>

          {/* Binaural : toggle + volume du fond (visible quand le fond est actif) */}
          {track.binaural && !isFallback ? (
            <View style={{ gap: Spacing.sm }}>
              <BinauralToggle value={binauralOn} onChange={setBinaural} />
              {binauralOn ? (
                <IntensitySlider
                  value={binauralVolume}
                  color={colors.accent}
                  label="Volume du fond binaural"
                  minLabel="discret"
                  maxLabel="présent"
                  onChange={setBinauralVolume}
                />
              ) : null}
            </View>
          ) : (
            <View style={{ height: Spacing.xxl }} />
          )}
        </View>
      </GestureDetector>
    </Animated.View>
  );
}

export function PlayerFull() {
  return (
    <ThemeScope scheme="dark">
      <PlayerFullContent />
    </ThemeScope>
  );
}
