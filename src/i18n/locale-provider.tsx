import { createContext, useContext, useEffect, type PropsWithChildren } from 'react';
import { Platform } from 'react-native';

import { _idiomaBase, obtenerTextos, type Idioma } from './index';
import { useIdiomaDelDispositivo } from './use-device-language';

const _contextoIdioma = createContext<Idioma>(_idiomaBase);

export function LocaleProvider({ children }: PropsWithChildren) {
  const idioma = useIdiomaDelDispositivo();

  useEffect(() => {
    if (Platform.OS === 'web') document.documentElement.lang = idioma;
  }, [idioma]);

  return <_contextoIdioma.Provider value={idioma}>{children}</_contextoIdioma.Provider>;
}

export function useTextos() {
  return obtenerTextos(useContext(_contextoIdioma));
}
