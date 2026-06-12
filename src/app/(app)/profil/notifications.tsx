/**
 * F2 · Notifications. TOUT off par défaut (opt-in strict, §9). Activer demande
 * la permission système. La PROGRAMMATION réelle (message hebdo, seuil
 * d'inactivité) est différée — contenu/seuils ⚠️ OUVERTS (§11). Le toggle
 * « Programme 7 jours » n'apparaît que si un programme est suivi (pas encore).
 */

import * as Notifications from 'expo-notifications';
import { useState } from 'react';
import { Alert, View } from 'react-native';

import { BackLink, Screen, Text, Toggle } from '@/components/ui';
import { SettingsRow } from '@/features/profile/settings-row';
import { useSettingsStore } from '@/stores';
import { Spacing } from '@/theme';

export default function NotificationsScreen() {
  const notifResume = useSettingsStore((s) => s.notifResume);
  const notifMessages = useSettingsStore((s) => s.notifMessages);
  const setNotification = useSettingsStore((s) => s.setNotification);
  const [busy, setBusy] = useState(false);

  const ensurePermission = async (): Promise<boolean> => {
    const current = await Notifications.getPermissionsAsync();
    if (current.granted) return true;
    const requested = await Notifications.requestPermissionsAsync();
    if (!requested.granted) {
      Alert.alert(
        'Notifications désactivées',
        'Pour les recevoir, autorise les notifications dans les réglages de ton téléphone.',
      );
      return false;
    }
    return true;
  };

  // Garde anti-double-clic : on désactive les toggles pendant la demande de permission.
  const handle = (key: 'resume' | 'messages') => async (next: boolean) => {
    if (busy) return;
    if (next) {
      setBusy(true);
      const granted = await ensurePermission();
      setBusy(false);
      if (!granted) return;
    }
    setNotification(key, next);
  };

  return (
    <Screen scroll padded>
      <BackLink label="Profil" />
      <Text variant="title">Notifications.</Text>
      <Text variant="bodyLg" color="textSecondary">
        Tout est désactivé par défaut. Tu actives uniquement ce que tu veux.
      </Text>

      <View style={{ gap: Spacing.sm }}>
        <Text variant="mono" color="textMuted" uppercase>
          Fonctionnelles
        </Text>
        <SettingsRow
          label="Reprise d’une séance interrompue"
          subtitle="Un rappel discret si tu as laissé une séance en cours."
          right={
            <Toggle
              value={notifResume}
              onChange={handle('resume')}
              disabled={busy}
              accessibilityLabel="Reprise d’une séance interrompue"
            />
          }
        />
      </View>

      <View style={{ gap: Spacing.sm }}>
        <Text variant="mono" color="textMuted" uppercase>
          Messages d’accompagnement
        </Text>
        <SettingsRow
          label="Un mot par semaine, et après une pause"
          subtitle="Quelques mots, de temps en temps. Tu peux les couper à tout moment."
          right={
            <Toggle
              value={notifMessages}
              onChange={handle('messages')}
              disabled={busy}
              accessibilityLabel="Messages d’accompagnement"
            />
          }
        />
      </View>

      <View style={{ height: Spacing.lg }} />
    </Screen>
  );
}
