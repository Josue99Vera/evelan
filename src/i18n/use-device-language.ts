import { useState } from 'react';
import { I18nManager, Platform, Settings } from 'react-native';

import { resolverIdioma } from './index';

function leerIdiomaDelDispositivo() {
  // iOS expone los idiomas preferidos en Settings y Android usa la configuración nativa.
  if (Platform.OS === 'ios') {
    const idiomas: unknown = Settings.get('AppleLanguages');
    const idiomaPrincipal: unknown = Array.isArray(idiomas) ? idiomas[0] : null;
    return resolverIdioma(typeof idiomaPrincipal === 'string' ? idiomaPrincipal : null);
  }

  return resolverIdioma(I18nManager.getConstants().localeIdentifier);
}

export function useIdiomaDelDispositivo() {
  const [idioma] = useState(leerIdiomaDelDispositivo);
  return idioma;
}
