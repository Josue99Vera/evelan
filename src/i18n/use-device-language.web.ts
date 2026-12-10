import { useSyncExternalStore } from 'react';

import { _idiomaBase, resolverIdioma } from './index';

function leerIdiomaDelNavegador() {
  return resolverIdioma(navigator.languages?.[0] ?? navigator.language);
}

function observarIdiomaDelNavegador(avisar: () => void) {
  window.addEventListener('languagechange', avisar);
  return () => window.removeEventListener('languagechange', avisar);
}

// La primera renderización web coincide con el HTML del servidor.
export function useIdiomaDelDispositivo() {
  return useSyncExternalStore(observarIdiomaDelNavegador, leerIdiomaDelNavegador, () => _idiomaBase);
}
