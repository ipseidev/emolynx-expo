/**
 * Sheet — feuille modale ancrée en bas, voile assombrissant au-dessus du contenu.
 *
 * Sobre et fermable (tap sur le voile ou bouton). Sert aux explications « + d'info »
 * (ex. « La méthode RITUAL » dans l'onboarding). S'appuie sur le `Modal` natif.
 */

import { type ReactNode } from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Halo } from '@/components/ui/halo';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Layout, Radius, Spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/theme-context';

export type SheetProps = {
  visible: boolean;
  onClose: () => void;
  /** Micro-repère (mono) affiché au-dessus du titre. */
  kicker?: string;
  title?: string;
  children?: ReactNode;
};

export function Sheet({ visible, onClose, kicker, title, children }: SheetProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Fermer"
        onPress={onClose}
        style={{ flex: 1, backgroundColor: colors.overlay, justifyContent: 'flex-end' }}>
        {/* Le contenu ne propage pas le tap (sinon il fermerait la feuille). */}
        <Pressable
          onPress={() => {}}
          style={{
            backgroundColor: colors.surface,
            borderTopLeftRadius: Radius.xl,
            borderTopRightRadius: Radius.xl,
            borderCurve: 'continuous',
            paddingHorizontal: Layout.screenPadding,
            paddingTop: Spacing.lg,
            paddingBottom: insets.bottom + Spacing.xl,
            maxHeight: '82%',
            overflow: 'hidden',
          }}>
          <Halo
            color={colors.ambientHalo}
            size={300}
            intensity={0.1}
            style={{ position: 'absolute', top: -150, right: -90 }}
          />

          {/* Poignée + fermeture */}
          <View style={{ alignItems: 'center', marginBottom: Spacing.md }}>
            <View style={{ width: 40, height: 4, borderRadius: 2, backgroundColor: colors.borderStrong }} />
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: Spacing.md }}>
            <View style={{ flex: 1, gap: Spacing.xs }}>
              {kicker ? (
                <Text variant="mono" color="textMuted" uppercase>
                  {kicker}
                </Text>
              ) : null}
              {title ? <Text variant="heading">{title}</Text> : null}
            </View>
            <Pressable accessibilityRole="button" accessibilityLabel="Fermer" onPress={onClose} hitSlop={12}>
              <Icon name="x" size={24} color="textSecondary" />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ gap: Spacing.md, paddingTop: Spacing.lg }}>
            {children}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
