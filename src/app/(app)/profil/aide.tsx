/**
 * F3 · Aide & ressources. Deux blocs (copys à confirmer).
 * Évolution prévue (pas V1) : contacts personnalisés par établissement.
 */

import { View } from 'react-native';

import { BackLink, Card, Icon, Screen, Text } from '@/components/ui';
import { Spacing } from '@/theme';

export default function Aide() {
  return (
    <Screen scroll padded>
      <BackLink label="Profil" />
      <Text variant="title">Aide & ressources.</Text>

      <Card>
        <View style={{ gap: Spacing.sm }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
            <Icon name="heart" size={18} color="identity" />
            <Text variant="heading">Accompagnement médical</Text>
          </View>
          <Text variant="body" color="textSecondary">
            Emolynx ne remplace pas un avis médical. Si tu traverses une période difficile ou qui
            dure, parles-en à un professionnel de santé.
          </Text>
        </View>
      </Card>

      <Card>
        <View style={{ gap: Spacing.sm }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
            <Icon name="users" size={18} color="identity" />
            <Text variant="heading">Ressources de ta structure</Text>
          </View>
          <Text variant="body" color="textSecondary">
            Tes référents RH, RSE ou santé au travail peuvent t’accompagner. Tu trouveras leurs
            coordonnées auprès de ta structure.
          </Text>
        </View>
      </Card>

      <View style={{ height: Spacing.lg }} />
    </Screen>
  );
}
