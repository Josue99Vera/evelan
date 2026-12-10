import { router } from 'expo-router';
import { View } from 'react-native';

import { AuthForm } from '@/components/auth/auth-form';
import { useDeslizamientoDerecho } from '@/hooks/use-deslizamiento-derecho';

function volverAlLogin() {
  router.dismissTo('/');
}

export default function RegistrationScreen() {
  const gestoDeRetroceso = useDeslizamientoDerecho(volverAlLogin);

  return (
    <View {...gestoDeRetroceso} style={{ flex: 1 }}>
      <AuthForm mode="register" />
    </View>
  );
}
