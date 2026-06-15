/**
 * ColorWheel — disque chromatique TSV avec point déplaçable (« Personnaliser »).
 *
 * Teinte = angle, saturation = rayon (centre = clair), luminosité = curseur.
 * Composant contrôlé : émet un hex « #RRGGBB » dès que l'utilisateur agit (jamais
 * au montage, pour ne pas auto-sélectionner une couleur). Pensé pour la
 * personnalisation douce du rituel : un preset suffit, ceci est l'option
 * « pour aller plus loin ».
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { runOnJS } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { IntensitySlider } from '@/components/ui/intensity-slider';
import { Text } from '@/components/ui/text';
import { hsvToHex } from '@/theme/color-utils';
import { Spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/theme-context';

const SEGMENTS = 48;
const THUMB = 26;
/** Plage de luminosité exposée (on évite le quasi-noir, peu apaisant). */
const VAL_MIN = 0.4;
const VAL_MAX = 1;

type Hsv = { h: number; s: number; v: number };

function hexToHsv(hex: string): Hsv | null {
  if (!/^#([0-9a-f]{6})$/i.test(hex)) return null;
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : d / max;
  return { h, s, v: max };
}

function polar(cx: number, cy: number, radius: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
}

export type ColorWheelProps = {
  /** Couleur courante (hex). Si absente/non-hex, on part d'un bleu doux. */
  value?: string | null;
  onChange: (hex: string) => void;
  size?: number;
};

export function ColorWheel({ value, onChange, size = 232 }: ColorWheelProps) {
  const { colors } = useTheme();
  const r = size / 2;

  const [hsv, setHsv] = useState<Hsv>(() => {
    const parsed = value ? hexToHsv(value) : null;
    return parsed ?? { h: 210, s: 0.45, v: 0.86 };
  });

  // On émet la couleur uniquement après une action utilisateur (pas au montage,
  // sinon ouvrir « Personnaliser » sélectionnerait une couleur sans intention).
  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    onChange(hsvToHex(hsv.h, hsv.s, hsv.v));
  }, [hsv, onChange]);

  const onMove = useCallback(
    (x: number, y: number) => {
      const dx = x - r;
      const dy = y - r;
      const s = Math.max(0, Math.min(1, Math.hypot(dx, dy) / r));
      let h = (Math.atan2(dy, dx) * 180) / Math.PI;
      if (h < 0) h += 360;
      setHsv((prev) => ({ ...prev, h, s }));
    },
    [r],
  );

  const onValChange = useCallback((v10: number) => {
    setHsv((prev) => ({ ...prev, v: VAL_MIN + (v10 / 10) * (VAL_MAX - VAL_MIN) }));
  }, []);

  const pan = Gesture.Pan()
    .minDistance(0)
    .onBegin((e) => {
      runOnJS(onMove)(e.x, e.y);
    })
    .onUpdate((e) => {
      runOnJS(onMove)(e.x, e.y);
    });

  const wedges = useMemo(() => {
    const step = 360 / SEGMENTS;
    return Array.from({ length: SEGMENTS }, (_, i) => {
      const a0 = i * step;
      const a1 = a0 + step + 1.2; // chevauchement pour masquer les coutures d'anti-aliasing
      const p0 = polar(r, r, r, a0);
      const p1 = polar(r, r, r, a1);
      return {
        d: `M ${r} ${r} L ${p0.x} ${p0.y} A ${r} ${r} 0 0 1 ${p1.x} ${p1.y} Z`,
        fill: hsvToHex(a0 + step / 2, 1, 1),
      };
    });
  }, [r]);

  const thumb = polar(r, r, hsv.s * r, hsv.h);
  const currentHex = hsvToHex(hsv.h, hsv.s, hsv.v);
  const valSlider = Math.round(((hsv.v - VAL_MIN) / (VAL_MAX - VAL_MIN)) * 10);

  return (
    <View style={{ gap: Spacing.lg, alignItems: 'center' }}>
      <GestureDetector gesture={pan}>
        <View
          accessibilityRole="adjustable"
          accessibilityLabel="Disque chromatique — déplace le point pour choisir ta couleur"
          style={{ width: size, height: size }}>
          <Svg width={size} height={size}>
            {wedges.map((w, i) => (
              <Path key={i} d={w.d} fill={w.fill} />
            ))}
          </Svg>
          {/* Voile blanc : saturation faible vers le centre. */}
          <View
            pointerEvents="none"
            style={{
              position: 'absolute',
              width: size,
              height: size,
              borderRadius: r,
              experimental_backgroundImage:
                'radial-gradient(circle at center, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 70%)',
            }}
          />
          {/* Voile sombre : luminosité. */}
          <View
            pointerEvents="none"
            style={{
              position: 'absolute',
              width: size,
              height: size,
              borderRadius: r,
              backgroundColor: '#000',
              opacity: 1 - hsv.v,
            }}
          />
          {/* Point déplaçable. */}
          <View
            pointerEvents="none"
            style={{
              position: 'absolute',
              left: thumb.x - THUMB / 2,
              top: thumb.y - THUMB / 2,
              width: THUMB,
              height: THUMB,
              borderRadius: THUMB / 2,
              backgroundColor: currentHex,
              borderWidth: 3,
              borderColor: '#FFFFFF',
            }}
          />
        </View>
      </GestureDetector>

      <IntensitySlider
        value={valSlider}
        minLabel="sombre"
        maxLabel="clair"
        label="Luminosité de la couleur"
        color={currentHex}
        onChange={onValChange}
        style={{ width: size }}
      />

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
        <View
          style={{
            width: 18,
            height: 18,
            borderRadius: 9,
            backgroundColor: currentHex,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        />
        <Text variant="mono" color="textMuted" uppercase>
          {currentHex}
        </Text>
      </View>
    </View>
  );
}
