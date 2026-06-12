/**
 * F1 · Profil. Identité (pseudo + structure), bandeau anonymat, apparence
 * (thème), réglages, déconnexion et suppression de compte (purge locale réelle).
 */

import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { Alert, View } from 'react-native';

import { Button, Card, Chip, Icon, Screen, Text } from '@/components/ui';
import { SettingsRow } from '@/features/profile/settings-row';
import { logout, purgeLocalData } from '@/lib/account';
import { useSettingsStore } from '@/stores';
import { Spacing, type ThemePreference } from '@/theme';

// TODO(backend) : URLs réelles.
const LEGAL_URL = 'https://emolynx.app/mentions-legales';
const TERMS_URL = 'https://emolynx.app/conditions';

const PREFS: { value: ThemePreference; label: string }[] = [
  { value: 'system', label: 'Système' },
  { value: 'light', label: 'Clair' },
  { value: 'dark', label: 'Sombre' },
];

export default function Profil() {
  const router = useRouter();

  const pseudo = useSettingsStore((s) => s.pseudo);
  const structureCode = useSettingsStore((s) => s.structureCode);
  const preference = useSettingsStore((s) => s.themePreference);
  const setPreference = useSettingsStore((s) => s.setThemePreference);
  const setOnboardingCompleted = useSettingsStore((s) => s.setOnboardingCompleted);
  // Cohérent avec F2 : seuls les toggles RÉELLEMENT exposés comptent (programme masqué).
  const notifOn = useSettingsStore((s) => s.notifResume || s.notifMessages);

  const replayOnboarding = () => {
    setOnboardingCompleted(false);
    router.replace('/splash');
  };

  const onLogout = () => {
    Alert.alert('Se déconnecter ?', 'Tu pourras te reconnecter avec ton pseudo.', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Se déconnecter',
        onPress: () => {
          logout();
          router.replace('/splash');
        },
      },
    ]);
  };

  const onDelete = () => {
    Alert.alert(
      'Supprimer mon compte ?',
      'Tout sera effacé de cet appareil : ton journal, ton historique, tes favoris, tes réglages. C’est irréversible.',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Tout supprimer',
          style: 'destructive',
          onPress: async () => {
            await purgeLocalData();
            router.replace('/splash');
          },
        },
      ],
    );
  };

  return (
    <Screen scroll padded>
      {/* Identité */}
      <View style={{ gap: Spacing.xs }}>
        <Text variant="title">{pseudo ?? 'Profil'}</Text>
        <Text variant="mono" color="textMuted" uppercase>
          {structureCode ? `Structure rattachée · ${structureCode}` : 'Sans structure rattachée'}
        </Text>
      </View>

      {/* Bandeau anonymat */}
      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
          <Icon name="shield" size={22} color="identity" />
          <Text variant="body" color="textSecondary" style={{ flex: 1 }}>
            Ton activité est anonyme. Personne dans ta structure ne peut t’identifier.
          </Text>
        </View>
      </Card>

      {/* Apparence */}
      <View style={{ gap: Spacing.md }}>
        <Text variant="mono" color="textMuted" uppercase>
          Apparence
        </Text>
        <View style={{ flexDirection: 'row', gap: Spacing.sm }}>
          {PREFS.map((p) => (
            <Chip
              key={p.value}
              label={p.label}
              selected={preference === p.value}
              onPress={() => setPreference(p.value)}
            />
          ))}
        </View>
      </View>

      {/* Réglages */}
      <View>
        <SettingsRow label="Son" value="Bientôt" onPress={() => Alert.alert('Bientôt', 'Le réglage du son arrive très vite.')} />
        <SettingsRow label="Accessibilité" subtitle="Suit la taille de texte de ton téléphone." />
        <SettingsRow
          label="Notifications"
          value={notifOn ? 'Activées' : 'Désactivées'}
          onPress={() => router.push('/profil/notifications')}
          showChevron
        />
        <SettingsRow label="Mentions légales" onPress={() => WebBrowser.openBrowserAsync(LEGAL_URL)} showChevron />
        <SettingsRow label="Conditions d’usage" onPress={() => WebBrowser.openBrowserAsync(TERMS_URL)} showChevron />
        <SettingsRow label="Aide & ressources" onPress={() => router.push('/profil/aide')} showChevron />
        <SettingsRow label="Revoir l’onboarding" onPress={replayOnboarding} showChevron />
      </View>

      {/* Compte */}
      <View style={{ gap: Spacing.sm }}>
        <Button variant="secondary" title="Se déconnecter" fullWidth onPress={onLogout} />
        <Button variant="ghost" title="Supprimer mon compte" fullWidth onPress={onDelete} />
      </View>

      <View style={{ height: Spacing.lg }} />
    </Screen>
  );
}
