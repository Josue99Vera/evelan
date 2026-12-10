import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

// Separa el color de los enlaces del texto del botón para mantener el contraste en ambos temas.
const _authColors = {
  light: {
    background: Colors.light.background,
    input: '#FFFFFF',
    text: '#0B0B0D',
    accent: '#A5120A',
    outline: '#F68B42',
    button: '#FFD6B5',
    buttonText: '#A5120A',
    icon: '#171441',
    divider: '#8C8C98',
  },
  dark: {
    background: Colors.dark.background,
    input: '#241F29',
    text: '#FAF5F3',
    accent: '#FFAD90',
    outline: '#DA885D',
    button: '#753820',
    buttonText: '#FFF1E9',
    icon: '#EEE5FF',
    divider: '#8C8197',
  },
} as const;

export function useAuthColors() {
  return _authColors[useColorScheme() === 'dark' ? 'dark' : 'light'];
}
