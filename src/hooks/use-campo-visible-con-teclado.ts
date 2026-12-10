import { useCallback, useEffect, useRef, type ComponentRef } from 'react';
import {
  Keyboard,
  Platform,
  TextInput,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ScrollView,
} from 'react-native';

const _margenSobreTeclado = 16;

export function useCampoVisibleConTeclado(pantallaActiva: boolean) {
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const alturaVisible = useRef(0);
  const posicionScroll = useRef(0);

  const ajustarCampoVisible = useCallback(() => {
    if (!pantallaActiva || Platform.OS === 'web' || !Keyboard.isVisible() || !alturaVisible.current) {
      return;
    }

    const scroll = scrollRef.current;
    const contenido = scroll?.getInnerViewRef();
    const campo = TextInput.State.currentlyFocusedInput();
    if (!scroll || !contenido || !campo) return;

    campo.measureLayout(contenido, (_, y, _ancho, alto) => {
      if (
        scrollRef.current !== scroll ||
        !Keyboard.isVisible() ||
        TextInput.State.currentlyFocusedInput() !== campo
      ) {
        return;
      }

      // La posición del campo se mide dentro del contenido, antes del desplazamiento.
      const destino = y + alto + _margenSobreTeclado - alturaVisible.current;
      if (destino > posicionScroll.current) {
        scroll.scrollTo({ y: destino, animated: true });
      }
    });
  }, [pantallaActiva]);

  useEffect(() => {
    if (!pantallaActiva || Platform.OS === 'web') return;
    const suscripcion = Keyboard.addListener('keyboardDidShow', ajustarCampoVisible);
    return () => suscripcion.remove();
  }, [ajustarCampoVisible]);

  function alCambiarAreaVisible(evento: LayoutChangeEvent) {
    alturaVisible.current = evento.nativeEvent.layout.height;
    ajustarCampoVisible();
  }

  function alDesplazar(evento: NativeSyntheticEvent<NativeScrollEvent>) {
    posicionScroll.current = evento.nativeEvent.contentOffset.y;
  }

  return { scrollRef, alCambiarAreaVisible, alDesplazar };
}
