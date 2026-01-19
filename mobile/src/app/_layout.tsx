import { Buffer } from 'buffer';
import 'react-native-get-random-values';
global.Buffer = Buffer;
if (__DEV__) {
  require('./_ReactotronConfig');
}

import { PerformanceDashboardToggle } from '@/components/dev/performance-dashboard';
import { useNavigationMetrics } from '@/lib/navigation-metrics';
import Provider from '@/providers/provider';
import {
  Inter_100Thin,
  Inter_100Thin_Italic,
  Inter_200ExtraLight,
  Inter_200ExtraLight_Italic,
  Inter_300Light,
  Inter_300Light_Italic,
  Inter_400Regular,
  Inter_400Regular_Italic,
  Inter_500Medium,
  Inter_500Medium_Italic,
  Inter_600SemiBold,
  Inter_600SemiBold_Italic,
  Inter_700Bold,
  Inter_700Bold_Italic,
  Inter_800ExtraBold,
  Inter_800ExtraBold_Italic,
  Inter_900Black,
  Inter_900Black_Italic,
  useFonts,
} from '@expo-google-fonts/inter';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import '../styles/global.css';
import SpInAppUpdates, { IAUUpdateKind, StartUpdateOptions } from 'sp-react-native-in-app-updates';
import { Platform } from 'react-native';

SplashScreen.setOptions({
  duration: 3500,
  fade: true,
});
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  SplashScreen.hideAsync();

  // Auto-track navigation timing (DEV only, no-op in prod)
  useNavigationMetrics();

  useFonts({
    Inter_100Thin,
    Inter_200ExtraLight,
    Inter_300Light,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
    Inter_900Black,
    Inter_100Thin_Italic,
    Inter_200ExtraLight_Italic,
    Inter_300Light_Italic,
    Inter_400Regular_Italic,
    Inter_500Medium_Italic,
    Inter_600SemiBold_Italic,
    Inter_700Bold_Italic,
    Inter_800ExtraBold_Italic,
    Inter_900Black_Italic,
  });

  const inAppUpdates = new SpInAppUpdates(false);
  inAppUpdates.checkNeedsUpdate().then((result) => {
    if (result.shouldUpdate) {
      let updateOptions: StartUpdateOptions = {};
      if (Platform.OS === 'android') {
        updateOptions = {
          updateType: IAUUpdateKind.FLEXIBLE,
        };
      }
      inAppUpdates.startUpdate(updateOptions);
    }
  });

  return (
    <Provider>
      <Stack
        screenOptions={{
          headerShown: false,
          presentation: 'card',
          fullScreenGestureEnabled: true,
          fullScreenGestureShadowEnabled: true,
          gestureEnabled: true,
        }}
        initialRouteName="(public)"
      >
        <Stack.Screen name="(protected)" options={{ headerShown: false }} />
        <Stack.Screen name="(public)" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      </Stack>
      {/* DEV ONLY: Performance metrics dashboard toggle */}
      <PerformanceDashboardToggle />
    </Provider>
  );
}
