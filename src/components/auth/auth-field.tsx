import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, type TextInputProps, View } from 'react-native';

import { useAuthColors } from './auth-theme';

type AuthFieldProps = TextInputProps & {
  label: string;
  compact?: boolean;
  passwordLabels?: { show: string; hide: string };
};

const _eyeIcon = require('@/assets/images/auth-eye.svg');

export function AuthField({ label, compact, passwordLabels, ...inputProps }: AuthFieldProps) {
  const colors = useAuthColors();
  const [muestraContrasena, setMuestraContrasena] = useState(false);
  const [tieneFoco, setTieneFoco] = useState(false);

  return (
    <View style={compact ? styles.compactField : styles.field}>
      <Text style={[styles.label, { color: colors.text }, compact && styles.compactLabel]}>
        {label}
      </Text>
      <View
        style={[
          styles.control,
          compact && styles.compactControl,
          { backgroundColor: colors.input, borderColor: tieneFoco ? colors.accent : colors.outline },
        ]}>
        <TextInput
          {...inputProps}
          accessibilityLabel={label}
          onFocus={(event) => {
            setTieneFoco(true);
            inputProps.onFocus?.(event);
          }}
          onBlur={(event) => {
            setTieneFoco(false);
            inputProps.onBlur?.(event);
          }}
          secureTextEntry={Boolean(passwordLabels) && !muestraContrasena}
          selectionColor={colors.accent}
          style={[styles.input, { color: colors.text }]}
        />
        {passwordLabels && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={muestraContrasena ? passwordLabels.hide : passwordLabels.show}
            accessibilityState={{ selected: muestraContrasena }}
            onPress={() => setMuestraContrasena((visible) => !visible)}
            style={styles.visibilityButton}>
            <Image source={_eyeIcon} style={styles.eye} contentFit="contain" tintColor={colors.icon} />
            {muestraContrasena && (
              <View style={[styles.eyeSlash, { backgroundColor: colors.icon }]} />
            )}
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 11 },
  compactField: { gap: 7 },
  label: { fontSize: 17, fontWeight: '600' },
  compactLabel: { fontSize: 15.5 },
  control: {
    minHeight: 45,
    flexDirection: 'row',
    alignItems: 'stretch',
    borderWidth: 1,
    borderRadius: 10,
  },
  compactControl: { minHeight: 40 },
  input: {
    flex: 1,
    minWidth: 0,
    paddingHorizontal: 12,
    paddingVertical: 7,
    fontSize: 16,
    outlineWidth: 0,
  },
  visibilityButton: {
    width: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 2,
  },
  eye: { width: 24, height: 19 },
  eyeSlash: {
    position: 'absolute',
    width: 26,
    height: 1.5,
    transform: [{ rotate: '-45deg' }],
  },
});
