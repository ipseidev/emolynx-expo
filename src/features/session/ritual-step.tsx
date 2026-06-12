/**
 * Enveloppe d'un écran de rituel : titre + sous-titre, contenu défilable,
 * CTA ancré en bas. Transition directionnelle douce (avancer = monte,
 * reculer = descend), sans rebond. Gère le clavier (champs « Autre »).
 */

import { type ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp, FadeOut } from 'react-native-reanimated';

import { Button, Text } from '@/components/ui';
import { Duration, Ease, Spacing } from '@/theme';

export type RitualStepProps = {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  ctaLabel: string;
  onCta: () => void;
  direction?: 'forward' | 'back';
};

export function RitualStep({ title, subtitle, children, ctaLabel, onCta, direction = 'forward' }: RitualStepProps) {
  const entering = (direction === 'back' ? FadeInUp : FadeInDown)
    .duration(Duration.base)
    .easing(Ease.enter);

  return (
    <Animated.View entering={entering} exiting={FadeOut.duration(Duration.fast)} style={{ flex: 1 }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            gap: Spacing.xl,
            paddingTop: Spacing.xl,
            paddingBottom: Spacing.xxl,
            flexGrow: 1,
          }}>
          <View style={{ gap: Spacing.sm }}>
            <Text variant="title">{title}</Text>
            {subtitle ? (
              <Text variant="bodyLg" color="textSecondary">
                {subtitle}
              </Text>
            ) : null}
          </View>
          {children}
        </ScrollView>
        <Button title={ctaLabel} size="lg" fullWidth onPress={onCta} />
      </KeyboardAvoidingView>
    </Animated.View>
  );
}
