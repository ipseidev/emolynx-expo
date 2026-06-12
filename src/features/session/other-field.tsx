/**
 * Champ « Autre » — GARDE-FOU anti-fuite (§8.1).
 *
 * Le texte saisi reste en useState LOCAL et ne quitte JAMAIS ce composant : on
 * ne remonte qu'un FLAG booléen (true ssi non-vide). Impossible de régresser la
 * fuite du texte vers le store / le payload / le serveur.
 */

import { useState } from 'react';

import { TextField } from '@/components/ui';

export type OtherFieldProps = {
  placeholder?: string;
  onFlagChange: (hasText: boolean) => void;
};

export function OtherField({ placeholder = 'Quelques mots, si tu veux…', onFlagChange }: OtherFieldProps) {
  const [text, setText] = useState('');
  return (
    <TextField
      value={text}
      onChangeText={(t) => {
        setText(t);
        onFlagChange(t.trim().length > 0);
      }}
      placeholder={placeholder}
      maxLength={60}
    />
  );
}
