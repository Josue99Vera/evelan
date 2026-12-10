import * as Device from 'expo-device';
import { Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AnimatedIcon } from '@/components/animated-icon';
import { HintRow } from '@/components/hint-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTextos } from '@/i18n/locale-provider';

function DevMenuHint() {
  const { starter: { home: textos } } = useTextos();
  if (Platform.OS === 'web') {
    return <ThemedText type="small">{textos.webHint}</ThemedText>;
  }
  if (Device.isDevice) {
    return <ThemedText type="small">{textos.deviceHint}</ThemedText>;
  }
  const shortcut = Platform.OS === 'android' ? textos.androidHint : textos.iosHint;
  return <ThemedText type="small">{shortcut}</ThemedText>;
}

export default function HomeScreen() {
  const { starter: { home: textos } } = useTextos();
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.heroSection}>
          <AnimatedIcon />
          <ThemedText type="title" style={styles.title}>
            {textos.welcome}
          </ThemedText>
        </ThemedView>

        <ThemedText type="code" style={styles.code}>
          {textos.getStarted}
        </ThemedText>

        <ThemedView type="backgroundElement" style={styles.stepContainer}>
          <HintRow
            title={textos.tryEditing}
            hint={<ThemedText type="code">{textos.sourceExample}</ThemedText>}
          />
          <HintRow title={textos.devTools} hint={<DevMenuHint />} />
          <HintRow
            title={textos.freshStart}
            hint={<ThemedText type="code">{textos.resetCommand}</ThemedText>}
          />
        </ThemedView>

        {Platform.OS === 'web' && <WebBadge />}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});
