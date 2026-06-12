/**
 * A3 · Pseudo + code structure.
 * Pseudonyme libre obligatoire ; code structure optionnel (6 car.).
 * Aucune autre donnée (ni email, ni téléphone — §2.1).
 *
 * NB : l'unicité du pseudo et la validité du code sont vérifiées côté serveur
 * (backend non câblé). Ici on stocke en local et on continue.
 */

import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, View } from 'react-native';

import { Button, Icon, Screen, Text, TextField } from '@/components/ui';
import { useSettingsStore } from '@/stores';
import { Spacing } from '@/theme';

export default function Pseudo() {
  const router = useRouter();
  const setIdentity = useSettingsStore((s) => s.setIdentity);

  const [pseudo, setPseudo] = useState('');
  const [code, setCode] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const pseudoError = submitted && pseudo.trim().length === 0;
  const codePartial = code.length > 0 && code.length < 6;

  const onContinue = () => {
    setSubmitted(true);
    if (pseudo.trim().length === 0) return;
    setIdentity({ pseudo: pseudo.trim(), structureCode: code.length === 6 ? code : null });
    router.push('/consent');
  };

  return (
    <Screen padded>
      <KeyboardAvoidingView
        style={{ flex: 1, gap: Spacing.xxl }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          hitSlop={8}
          style={({ pressed }) => [
            { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, alignSelf: 'flex-start' },
            pressed && { opacity: 0.7 },
          ]}>
          <Icon name="chevron-left" size={20} color="textSecondary" />
          <Text variant="mono" color="textSecondary" uppercase>
            Retour
          </Text>
        </Pressable>

        <View style={{ gap: Spacing.sm }}>
          <Text variant="title">Choisis un pseudo.</Text>
          <Text variant="bodyLg" color="textSecondary">
            Pas de nom, pas d’email. Juste un mot pour te reconnaître.
          </Text>
        </View>

        <View style={{ gap: Spacing.xxl }}>
          <TextField
            label="Pseudonyme"
            value={pseudo}
            onChangeText={setPseudo}
            placeholder="nuit douce"
            autoCapitalize="none"
            autoCorrect={false}
            maxLength={24}
            returnKeyType="next"
            tone={pseudoError ? 'error' : 'default'}
            hint={pseudoError ? 'Choisis un mot pour continuer.' : undefined}
          />
          <TextField
            label="Code structure"
            trailing="optionnel"
            value={code}
            onChangeText={(t) => setCode(t.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6))}
            placeholder="——————"
            mono
            autoCapitalize="characters"
            autoCorrect={false}
            maxLength={6}
            hint={codePartial ? 'Le code fait 6 caractères (ou laisse vide).' : undefined}
          />
        </View>

        <Text variant="bodySm" color="textMuted">
          Aucun lien avec ton identité réelle n’est demandé, ni stocké.
        </Text>

        <View style={{ flex: 1 }} />

        <Button title="Continuer" size="lg" fullWidth onPress={onContinue} />
      </KeyboardAvoidingView>
    </Screen>
  );
}
