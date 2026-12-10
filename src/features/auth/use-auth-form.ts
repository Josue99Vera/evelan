import { useState } from 'react';
import { Keyboard } from 'react-native';

import type { AuthMessageKey } from '@/i18n';

import { procesarFormulario } from './auth-submission';
import type { AuthDraft, AuthMode } from './auth-validation';

const _emptyDraft: AuthDraft = { name: '', email: '', password: '', confirmation: '' };

// Comparte el estado y los eventos del formulario entre inicio de sesión y registro.
export function useAuthForm(mode: AuthMode) {
  const [draft, setDraft] = useState(_emptyDraft);
  const [claveMensaje, setClaveMensaje] = useState<AuthMessageKey | null>(null);

  function actualizarCampo(field: keyof AuthDraft, value: string) {
    setDraft((previous) => ({ ...previous, [field]: value }));
    setClaveMensaje(null);
  }

  function mostrarMensaje(clave: AuthMessageKey) {
    Keyboard.dismiss();
    setClaveMensaje(clave);
  }

  function enviarFormulario() {
    mostrarMensaje(procesarFormulario(mode, draft));
  }

  return { draft, claveMensaje, actualizarCampo, mostrarMensaje, enviarFormulario };
}
