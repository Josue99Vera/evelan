import { Image } from 'expo-image';
import { Link, useIsFocused } from 'expo-router';
import type { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useCampoVisibleConTeclado } from '@/hooks/use-campo-visible-con-teclado';
import { useTextos } from '@/i18n/locale-provider';

import { useAuthColors } from './auth-theme';

type AuthScreenProps = PropsWithChildren<{ title: string; isRegistration: boolean }>;

const _mark = require('@/assets/images/evelan-mark.svg');
const _corner = require('@/assets/images/evelan-corner.svg');

export function AuthScreen({ title, isRegistration, children }: AuthScreenProps) {
  const insets = useSafeAreaInsets();
  const colors = useAuthColors();
  const pantallaActiva = useIsFocused();
  const { scrollRef, alCambiarAreaVisible, alDesplazar } =
    useCampoVisibleConTeclado(pantallaActiva);
  const { app, auth } = useTextos();
  const footer = isRegistration ? auth.registerFooter : auth.loginFooter;
  const [beforeLink, afterLink] = footer.sentence.split('{link}');

  return (
    <KeyboardAvoidingView
      style={[styles.screen, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'web' ? undefined : 'padding'}>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scroll}
        bounces={false}
        onLayout={alCambiarAreaVisible}
        onScroll={alDesplazar}
        scrollEventThrottle={16}
        keyboardShouldPersistTaps="handled">
        <View
          style={[
            styles.content,
            {
              paddingTop: Math.max(49, insets.top + 14),
              paddingBottom: Math.max(40, insets.bottom + 16),
              paddingLeft: Math.max(27, insets.left + 12),
              paddingRight: Math.max(27, insets.right + 12),
            },
          ]}>
          <View pointerEvents="none" style={styles.decoration}>
            <Image source={_corner} style={styles.decorationImage} contentFit="contain" />
          </View>
          <View style={styles.brand}>
            <Image source={_mark} style={styles.mark} contentFit="contain" />
            <Text style={[styles.wordmark, { color: colors.text }]}>{app.brand}</Text>
          </View>

          <Text
            accessibilityRole="header"
            style={[styles.title, { color: colors.text }, isRegistration && styles.compactTitle]}>
            {title}
          </Text>
          {children}

          <Text style={[styles.footer, { color: colors.text }]}>
            {beforeLink}
            {/* Registro conserva Login en el historial y su enlace de vuelta cierra Registro. */}
            <Link
              href={isRegistration ? '/' : '/registro'}
              dismissTo={isRegistration}
              style={[styles.footerLink, { color: colors.accent }]}>
              {footer.link}
            </Link>
            {afterLink}
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { flexGrow: 1 },
  content: { width: '100%', maxWidth: 480, alignSelf: 'center', overflow: 'hidden' },
  decoration: { position: 'absolute', top: 0, right: 0, width: '39%', aspectRatio: 350 / 336 },
  decorationImage: { width: '100%', height: '100%' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 35 },
  mark: { width: 66, height: 53 },
  wordmark: { fontSize: 36, fontWeight: '900', letterSpacing: -1.9 },
  title: { fontSize: 27, fontWeight: '700', marginBottom: 22 },
  compactTitle: { marginBottom: 17 },
  footer: {
    marginTop: 41,
    fontSize: 15.5,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 24,
  },
  footerLink: { fontWeight: '700' },
});
