import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { setBackgroundColorAsync } from 'expo-system-ui';
import { useEffect } from 'react';
import { Platform, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { LocaleProvider } from '@/i18n/locale-provider';

export default function RootLayout() {
  const esTemaOscuro = useColorScheme() === 'dark';
  const backgroundColor = Colors[esTemaOscuro ? 'dark' : 'light'].background;
  const temaBase = esTemaOscuro ? DarkTheme : DefaultTheme;

  useEffect(() => {
    if (Platform.OS === 'web') return;

    // Android puede mostrar el fondo de la ventana nativa durante una transición.
    void setBackgroundColorAsync(backgroundColor).catch((error) => {
      console.warn('No se pudo actualizar el fondo nativo de Evelan.', error);
    });
  }, [backgroundColor]);

  // El fondo de las escenas y del contenedor coincide con el de cada pantalla.
  return (
    <LocaleProvider>
      <ThemeProvider value={{ ...temaBase, colors: { ...temaBase.colors, background: backgroundColor } }}>
        <View style={{ flex: 1, backgroundColor }}>
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor } }} />
          <StatusBar style={esTemaOscuro ? 'light' : 'dark'} />
        </View>
      </ThemeProvider>
    </LocaleProvider>
  );
}
