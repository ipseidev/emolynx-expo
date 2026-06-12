import { Redirect } from 'expo-router';

import { useSettingsStore } from '@/stores';

/**
 * Aiguillage initial : onboarding au premier lancement, sinon l'app.
 * (Le rendu n'a lieu qu'après hydratation du store — géré dans le root layout.)
 */
export default function Index() {
  const onboardingCompleted = useSettingsStore((s) => s.onboardingCompleted);
  return <Redirect href={onboardingCompleted ? '/home' : '/splash'} />;
}
