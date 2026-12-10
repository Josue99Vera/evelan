import type { AuthMessageKey } from '@/i18n';

export type AuthMode = 'login' | 'register';

export type AuthDraft = {
  name: string;
  email: string;
  password: string;
  confirmation: string;
};

// La comprobación del nombre y la confirmación de contraseña solo aplica al registro.
export function validarFormulario(mode: AuthMode, draft: AuthDraft): AuthMessageKey | null {
  if (mode === 'register' && !draft.name.trim()) return 'missingName';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) {
    return 'invalidEmail';
  }
  if (!draft.password) return 'missingPassword';
  if (mode === 'register' && draft.password !== draft.confirmation) {
    return 'mismatchedPasswords';
  }
  return null;
}
