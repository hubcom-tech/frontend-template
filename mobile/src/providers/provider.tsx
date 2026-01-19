import UpdateLoadingScreen from '@/components/loading-update-new-version';
import { NAV_THEME } from '@/lib/constants';
import { EXPO_PUBLIC_HOT_UPDATER_API, EXPO_PUBLIC_MICROSOFT_CLARITY_ID } from '@/lib/env';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { HotUpdater, getUpdateSource } from '@hot-updater/react-native';
import { DarkTheme, Theme, ThemeProvider } from '@react-navigation/native';
import { PortalHost } from '@rn-primitives/portal';
import { Buffer } from 'buffer';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Platform, StatusBar, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { TanStackProvider } from './tan-stack/react-query';
import ToastModifiedProvider from './ToastProvider';
import { I18nProvider } from './i18nProvider';
// import { FormLockProvider } from '@/contexts/FormLockProvider';
import * as Clarity from '@microsoft/react-native-clarity';
import { ClarityConfig, LogLevel } from '@microsoft/react-native-clarity';
global.Buffer = Buffer;

const DARK_THEME: Theme = {
  ...DarkTheme,
  colors: NAV_THEME.dark,
};

// --- Main Provider ---
const Provider = ({ children }: { children: React.ReactNode }) => {
  const hasMounted = useRef(false);
  const [isReady, setIsReady] = useState(false);
  const projectId = EXPO_PUBLIC_MICROSOFT_CLARITY_ID;

  useEffect(() => {
    const config: ClarityConfig = {
      logLevel: LogLevel.Verbose,
    };

    Clarity.initialize(projectId, config);
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (hasMounted.current) return;
    if (Platform.OS === 'web') document.documentElement.classList.add('bg-background');
    setIsReady(true);
    hasMounted.current = true;
  }, []);

  if (!isReady) return null;

  return (
    <TanStackProvider>
      <I18nProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <KeyboardProvider>
            <SafeAreaProvider>
              <SafeAreaView edges={[]} style={globalStyles.droidSafeArea}>
                <BottomSheetModalProvider>
                  <ThemeProvider value={DARK_THEME}>
                    <StatusBar barStyle="light-content" />

                    {children}
                    <PortalHost />
                  </ThemeProvider>
                </BottomSheetModalProvider>
              </SafeAreaView>
            </SafeAreaProvider>
          </KeyboardProvider>
        </GestureHandlerRootView>
        <ToastModifiedProvider />
      </I18nProvider>
    </TanStackProvider>
  );
};

export default HotUpdater.wrap({
  source: getUpdateSource(EXPO_PUBLIC_HOT_UPDATER_API, {
    updateStrategy: 'appVersion',
  }),
  reloadOnForceUpdate: true,
  fallbackComponent: ({ progress, status }) => <UpdateLoadingScreen status={status} progress={progress} />,
})(Provider as any);

const useIsomorphicLayoutEffect = Platform.OS === 'web' && typeof window === 'undefined' ? useEffect : useLayoutEffect;

const globalStyles = StyleSheet.create({
  droidSafeArea: {
    flex: 1,
    backgroundColor: 'black',
  },
});
