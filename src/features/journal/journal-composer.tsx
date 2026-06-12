/**
 * Saisie du journal (E1) — partagé entre nouvelle entrée et édition.
 *
 * Tout reste 100 % local (SQLite via useJournalStore) : rien n'est envoyé nulle
 * part. Repères = 7 amorces SANS réponse attendue. « Avant de partir » : deux
 * champs libres optionnels.
 */

import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BackLink, Button, Icon, Text, TextField } from '@/components/ui';
import { type JournalEntry } from '@/lib/journal-db';
import { longDate } from '@/lib/date-fr';
import { useJournalStore } from '@/stores';
import { Duration, FontFamily, Layout, Spacing, useTheme } from '@/theme';

// Amorces de réflexion — aucune n'attend de réponse (copys à confirmer).
const REPERES = [
  'Qu’est-ce qui a pesé aujourd’hui ?',
  'Qu’est-ce qui t’a fait du bien, même un instant ?',
  'Qu’est-ce que tu aurais aimé dire, et à qui ?',
  'De quoi as-tu eu besoin, aujourd’hui ?',
  'Qu’est-ce que tu portes pour les autres ?',
  'Qu’est-ce qui pourrait être un peu plus léger ?',
  'Y a-t-il quelque chose à déposer ici, et à laisser ?',
];

export function JournalComposer({ entry }: { entry?: JournalEntry }) {
  const router = useRouter();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const isEdit = !!entry;
  const add = useJournalStore((s) => s.add);
  const edit = useJournalStore((s) => s.edit);
  const remove = useJournalStore((s) => s.remove);

  const [body, setBody] = useState(entry?.body ?? '');
  const [victory, setVictory] = useState(entry?.victory ?? '');
  const [intention, setIntention] = useState(entry?.intention ?? '');
  const [showReperes, setShowReperes] = useState(false);

  const canSave = (body.trim() + victory.trim() + intention.trim()).length > 0;
  const draft = { body, victory, intention };

  const onSave = async () => {
    if (!canSave) return;
    try {
      if (isEdit && entry) {
        await edit(entry.id, draft);
        router.back();
      } else {
        await add(draft);
        setBody('');
        setVictory('');
        setIntention('');
        router.push('/journal/historique');
      }
    } catch {
      // Intégrité d'abord : ne pas naviguer/effacer si l'écriture locale a échoué.
      Alert.alert('Enregistrement impossible', 'Ton entrée n’a pas pu être enregistrée sur l’appareil. Réessaie.');
    }
  };

  // « Plus tard » : on quitte vers l'historique SANS effacer (le brouillon reste en place).
  const onLater = () => router.push('/journal/historique');

  const onDelete = () => {
    if (!entry) return;
    Alert.alert('Supprimer cette entrée ?', 'Elle sera définitivement effacée de cet appareil.', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: async () => {
          try {
            await remove(entry.id);
            router.back();
          } catch {
            Alert.alert('Suppression impossible', 'L’entrée n’a pas pu être supprimée. Réessaie.');
          }
        },
      },
    ]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingTop: insets.top + Spacing.sm,
            paddingHorizontal: Layout.screenPadding,
            paddingBottom: Spacing.xl,
            gap: Spacing.xl,
          }}>
          {/* En-tête */}
          {isEdit ? (
            <View style={{ gap: Spacing.sm }}>
              <BackLink label="Journal" />
              <Text variant="mono" color="textMuted" uppercase>
                {longDate(entry.createdAt)}
              </Text>
            </View>
          ) : (
            <View style={{ gap: Spacing.sm }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text variant="mono" color="textMuted" uppercase>
                  {longDate(Date.now())}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Tes entrées"
                  onPress={() => router.push('/journal/historique')}
                  hitSlop={8}
                  style={({ pressed }) => pressed && { opacity: 0.7 }}>
                  <Text variant="label" color="textSecondary">
                    Tes entrées ›
                  </Text>
                </Pressable>
              </View>
              <Text variant="title">Pose ce que tu veux. Ou rien.</Text>
            </View>
          )}

          {/* Corps libre */}
          <TextInput
            accessibilityLabel="Ta saisie du jour"
            value={body}
            onChangeText={setBody}
            multiline
            placeholder="Quelques mots, une phrase, un fragment. Personne d’autre ne le lira."
            placeholderTextColor={colors.textMuted}
            selectionColor={colors.accent}
            style={{
              fontFamily: FontFamily.body,
              fontSize: 18,
              lineHeight: 28,
              color: colors.text,
              minHeight: 160,
              textAlignVertical: 'top',
            }}
          />

          {/* Repères repliables */}
          <View style={{ gap: Spacing.sm }}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: showReperes }}
              accessibilityLabel="Si tu veux aller plus loin, quelques repères"
              onPress={() => setShowReperes((v) => !v)}
              hitSlop={8}
              style={({ pressed }) => [
                { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
                pressed && { opacity: 0.7 },
              ]}>
              <Text variant="bodySm" color="textSecondary">
                Si tu veux aller plus loin, quelques repères :
              </Text>
              <Icon name={showReperes ? 'chevron-up' : 'chevron-down'} size={18} color="textMuted" />
            </Pressable>
            {showReperes ? (
              <Animated.View
                entering={FadeIn.duration(Duration.fast)}
                exiting={FadeOut.duration(Duration.instant)}
                style={{ gap: Spacing.sm, paddingLeft: Spacing.sm }}>
                {REPERES.map((q) => (
                  <Text key={q} variant="bodySm" color="textMuted">
                    {`· ${q}`}
                  </Text>
                ))}
              </Animated.View>
            ) : null}
          </View>

          {/* Avant de partir */}
          <View style={{ gap: Spacing.lg }}>
            <Text variant="mono" color="textMuted" uppercase>
              Avant de partir…
            </Text>
            <View style={{ gap: Spacing.sm }}>
              <Text variant="body" color="textSecondary">
                Une petite victoire aujourd’hui, même minuscule.
              </Text>
              <TextField value={victory} onChangeText={setVictory} accessibilityLabel="Une petite victoire" />
            </View>
            <View style={{ gap: Spacing.sm }}>
              <Text variant="body" color="textSecondary">
                Une intention à garder avec toi.
              </Text>
              <TextField value={intention} onChangeText={setIntention} accessibilityLabel="Une intention" />
            </View>
          </View>

          {/* Footer cadenas */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
            <Icon name="lock" size={14} color="textMuted" />
            <Text variant="bodySm" color="textMuted">
              Ce que tu écris reste sur cet appareil.
            </Text>
          </View>
        </ScrollView>

        {/* Actions */}
        <View style={{ paddingHorizontal: Layout.screenPadding, paddingBottom: insets.bottom + Spacing.md, gap: Spacing.md }}>
          <Button title="Enregistrer" size="lg" fullWidth disabled={!canSave} onPress={onSave} />
          {isEdit ? (
            <Button variant="ghost" title="Supprimer" fullWidth onPress={onDelete} />
          ) : (
            <Button variant="ghost" title="Plus tard" fullWidth onPress={onLater} />
          )}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
