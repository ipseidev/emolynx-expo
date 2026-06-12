/**
 * Écran unique du parcours : monte la machine d'étapes, l'en-tête R-I-T-U-A-L
 * et le corps keyé par étape (transition douce). Le lecteur est un overlay
 * racine (GlobalPlayer), pas un écran d'ici.
 */

import { Redirect, useLocalSearchParams } from 'expo-router';
import type { ComponentType } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SessionHeader } from '@/features/session/session-header';
import {
  AncrerAfter,
  InspirerAfter,
  LaisserAfter,
  RessentirAfter,
  TransposerAfter,
  UnifierAfter,
} from '@/features/session/steps/after-steps';
import {
  AncrerBefore,
  InspirerBefore,
  LaisserBefore,
  RessentirBefore,
  TransposerBefore,
  UnifierBefore,
} from '@/features/session/steps/before-steps';
import { type StepScreenProps, useSessionFlow } from '@/features/session/use-session-flow';
import { Layout, Spacing, useTheme } from '@/theme';

const BEFORE: ComponentType<StepScreenProps>[] = [
  RessentirBefore,
  InspirerBefore,
  TransposerBefore,
  UnifierBefore,
  AncrerBefore,
  LaisserBefore,
];
const AFTER: ComponentType<StepScreenProps>[] = [
  RessentirAfter,
  InspirerAfter,
  TransposerAfter,
  UnifierAfter,
  AncrerAfter,
  LaisserAfter,
];

export default function SessionScreen() {
  const { trackId, stage } = useLocalSearchParams<{ trackId?: string; stage?: string }>();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const flow = useSessionFlow({ trackId: trackId ?? '', stage });

  if (!trackId || !flow.track) {
    return <Redirect href="/home" />;
  }

  const Step = (flow.phase === 'before' ? BEFORE : AFTER)[flow.index];

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: insets.top + Spacing.sm,
        paddingHorizontal: Layout.screenPadding,
        paddingBottom: insets.bottom + Spacing.md,
      }}>
      <SessionHeader
        phase={flow.phase}
        index={flow.index}
        total={flow.total}
        onBack={flow.onBack}
        onSkip={flow.skip}
      />
      <View style={{ flex: 1 }} key={`${flow.phase}-${flow.index}`}>
        <Step direction={flow.direction} onNext={flow.next} />
      </View>
    </View>
  );
}
