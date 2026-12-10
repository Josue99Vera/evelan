import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { AuthMode } from '@/features/auth/auth-validation';
import { useAuthForm } from '@/features/auth/use-auth-form';
import { useTextos } from '@/i18n/locale-provider';

import { AuthButton, AuthOptions } from './auth-actions';
import { AuthField } from './auth-field';
import { AuthScreen } from './auth-screen';
import { useAuthColors } from './auth-theme';

export function AuthForm({ mode }: { mode: AuthMode }) {
  const colors = useAuthColors();
  const esRegistro = mode === 'register';
  const { draft, claveMensaje, actualizarCampo, mostrarMensaje, enviarFormulario } =
    useAuthForm(mode);
  const { auth: textos } = useTextos();

  return (
    <AuthScreen title={esRegistro ? textos.registerTitle : textos.loginTitle} isRegistration={esRegistro}>
      <View style={[styles.fields, esRegistro && styles.compactFields]}>
        {esRegistro && (
          <AuthField
            compact
            label={textos.fullName}
            autoComplete="name"
            autoCapitalize="words"
            value={draft.name}
            onChangeText={(value) => actualizarCampo('name', value)}
          />
        )}
        <AuthField
          compact={esRegistro}
          label={textos.email}
          keyboardType="email-address"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect={false}
          value={draft.email}
          onChangeText={(value) => actualizarCampo('email', value)}
        />
        <AuthField
          compact={esRegistro}
          label={textos.password}
          passwordLabels={textos.passwordVisibility}
          autoComplete={esRegistro ? 'new-password' : 'current-password'}
          autoCapitalize="none"
          autoCorrect={false}
          value={draft.password}
          onChangeText={(value) => actualizarCampo('password', value)}
          onSubmitEditing={esRegistro ? undefined : enviarFormulario}
        />
        {esRegistro && (
          <AuthField
            compact
            label={textos.passwordConfirmation}
            passwordLabels={textos.confirmationVisibility}
            autoComplete="new-password"
            autoCapitalize="none"
            autoCorrect={false}
            value={draft.confirmation}
            onChangeText={(value) => actualizarCampo('confirmation', value)}
            onSubmitEditing={enviarFormulario}
          />
        )}
      </View>

      {!esRegistro && (
        <Pressable
          accessibilityRole="button"
          style={styles.recovery}
          onPress={() => mostrarMensaje('recoveryUnavailable')}>
          <Text style={[styles.recoveryLink, { color: colors.accent }]}>{textos.forgotPassword}</Text>
        </Pressable>
      )}

      <View style={esRegistro ? styles.compactSubmit : styles.submit}>
        {claveMensaje && (
          <Text
            accessibilityRole="alert"
            accessibilityLiveRegion="polite"
            style={[styles.message, { color: colors.accent }]}>
            {textos.messages[claveMensaje]}
          </Text>
        )}
        <AuthButton
          label={esRegistro ? textos.registerButton : textos.loginButton}
          onPress={enviarFormulario}
        />
      </View>

      <AuthOptions
        compact={esRegistro}
        onGoogle={() => mostrarMensaje('googleUnavailable')}
        onPhone={() => mostrarMensaje('phoneUnavailable')}
      />
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  fields: { gap: 11 },
  compactFields: { gap: 8 },
  recovery: { alignSelf: 'flex-start', marginTop: 13, minHeight: 35, justifyContent: 'center' },
  recoveryLink: {
    fontSize: 14.5,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  submit: { marginTop: 16 },
  compactSubmit: { marginTop: 17 },
  message: { fontSize: 14, marginBottom: 9 },
});
