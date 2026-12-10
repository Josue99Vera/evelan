import { useMemo } from 'react';
import { PanResponder, type PanResponderGestureState } from 'react-native';

const _distanciaActivacion = 22;
const _distanciaConfirmacion = 60;

function esDeslizamientoDerecho({ dx, dy }: PanResponderGestureState, distancia: number) {
  return dx >= distancia && dx > Math.abs(dy) * 1.5;
}

export function useDeslizamientoDerecho(alDeslizar: () => void) {
  const responder = useMemo(
    () =>
      PanResponder.create({
        // Reclama el gesto solo cuando predomina el movimiento horizontal hacia la derecha.
        onMoveShouldSetPanResponder: (_, gesto) =>
          gesto.numberActiveTouches === 1 && esDeslizamientoDerecho(gesto, _distanciaActivacion),
        onPanResponderRelease: (_, gesto) => {
          // PanResponder reinicia la distancia al asumir el gesto.
          if (esDeslizamientoDerecho(gesto, _distanciaConfirmacion)) alDeslizar();
        },
      }),
    [alDeslizar],
  );

  return responder.panHandlers;
}
