import type { AuthMessageKey } from '@/i18n';

import { validarFormulario, type AuthDraft, type AuthMode } from './auth-validation';

export function procesarFormulario(mode: AuthMode, draft: AuthDraft): AuthMessageKey {
  const error = validarFormulario(mode, draft);
  if (error) return error;

  // TODO: Para mode === 'login', llama aquí a la función de la API de inicio de sesión
  // con draft.email.trim() y draft.password, y procesa la respuesta del servidor.
  return 'authUnavailable';
}
