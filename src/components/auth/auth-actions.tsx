import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTextos } from '@/i18n/locale-provider';

import { useAuthColors } from './auth-theme';

const _googleIcon = require('@/assets/images/google-sign-in.svg');

export function AuthButton({ label, onPress }: { label: string; onPress: () => void }) {
  const colors = useAuthColors();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.submit,
        { backgroundColor: colors.button },
        pressed && styles.pressed,
      ]}>
      <Text style={[styles.submitText, { color: colors.buttonText }]}>{label}</Text>
    </Pressable>
  );
}

type AuthOptionsProps = {
  compact?: boolean;
  onGoogle: () => void;
  onPhone: () => void;
};

export function AuthOptions({ compact, onGoogle, onPhone }: AuthOptionsProps) {
  const { auth } = useTextos();
  const colors = useAuthColors();
  const lineStyle = [styles.line, { backgroundColor: colors.divider }];
  const providerStyle = [styles.provider, { borderColor: colors.outline }];

  return (
    <View style={[styles.options, compact && styles.compactOptions]}>
      <View style={styles.divider}>
        <View style={lineStyle} />
        <Text style={[styles.dividerLabel, { color: colors.icon }]}>{auth.or}</Text>
        <View style={lineStyle} />
      </View>

      <View style={styles.providers}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={auth.continueWithGoogle}
          onPress={onGoogle}
          style={({ pressed }) => [providerStyle, pressed && styles.pressed]}>
          <Image source={_googleIcon} style={styles.google} contentFit="contain" />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={auth.continueWithPhone}
          onPress={onPhone}
          style={({ pressed }) => [providerStyle, pressed && styles.pressed]}>
          <View style={[styles.phone, { borderColor: colors.accent }]}>
            <View style={[styles.phoneDot, { backgroundColor: colors.accent }]} />
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  submit: {
    minHeight: 54,
    marginHorizontal: -7,
    borderRadius: 17,
    paddingVertical: 11,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitText: { fontSize: 20, fontWeight: '700' },
  pressed: { opacity: 0.72 },
  options: { marginTop: 44, gap: 22, paddingHorizontal: 3 },
  compactOptions: { marginTop: 18, gap: 13 },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 16, marginHorizontal: -7 },
  line: { flex: 1, height: 1 },
  dividerLabel: { fontSize: 17, fontWeight: '700', textAlign: 'center' },
  providers: { flexDirection: 'row', justifyContent: 'center', gap: 22 },
  provider: {
    height: 61,
    width: 61,
    borderRadius: 31,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  google: { height: 29, width: 29 },
  phone: {
    height: 29,
    width: 19,
    borderWidth: 2,
    borderRadius: 4,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 3,
  },
  phoneDot: { width: 3, height: 3, borderRadius: 2 },
});
