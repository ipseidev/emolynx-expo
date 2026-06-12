/**
 * G2 · Outil SOS en cours. Guidage visuel plein écran selon l'outil choisi.
 * « Quitter » -> retour au choix ; « Terminer » -> ferme le SOS.
 * Aucune donnée individuelle enregistrée.
 */

import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';

import { BreathTool } from '@/features/sos/breath-tool';
import { StepTool } from '@/features/sos/step-tool';
import { type SosToolId, SOS_TOOLS } from '@/features/sos/sos-tools';

export default function SosToolScreen() {
  const router = useRouter();
  const { tool } = useLocalSearchParams<{ tool?: string }>();

  const def = tool && tool in SOS_TOOLS ? SOS_TOOLS[tool as SosToolId] : undefined;
  if (!def) {
    return <Redirect href="/sos" />;
  }

  const onQuit = () => router.back();
  const onFinish = () => router.dismissAll();

  if (def.config.kind === 'breath') {
    return (
      <BreathTool
        variant={def.config.variant}
        phases={def.config.phases}
        guidance={def.config.guidance}
        onQuit={onQuit}
        onFinish={onFinish}
      />
    );
  }

  return <StepTool steps={def.config.steps} onQuit={onQuit} onFinish={onFinish} />;
}
