import { EXPO_PUBLIC_IDENTITY_SERVER_TENANT } from '@/lib/env';
import * as LocalAuthentication from 'expo-local-authentication';
import { useEffect, useState } from 'react';
import { Alert, AppState, Linking, Platform } from 'react-native';
import { MMKV } from 'react-native-mmkv';

const biometricStorage = new MMKV({
  id: `${EXPO_PUBLIC_IDENTITY_SERVER_TENANT}_biometric_storage`,
});

const BIOMETRIC_KEY = 'biometric_enabled';

export function useBiometricSettings() {
  const [isSupported, setIsSupported] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const refreshStatus = async () => {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      
      setIsSupported(hasHardware); // Even if not enrolled, the hardware exists

      const savedValue = biometricStorage.getBoolean(BIOMETRIC_KEY) === true;

      // Only force false if there is NO HARDWARE at all.
      // If it's just not enrolled or permission denied, keep the user preference
      // but the app will handle the failure when actually trying to authenticate.
      if (!hasHardware && savedValue) {
        biometricStorage.set(BIOMETRIC_KEY, false);
        setIsEnabled(false);
      } else {
        setIsEnabled(savedValue);
      }
    } catch (error) {
      console.error('Error refreshing biometric status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshStatus();

    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState === 'active') {
        refreshStatus();
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  const openSystemSettings = () => {
    if (Platform.OS === 'ios') {
      Linking.openURL('app-settings:');
    } else {
      Linking.sendIntent('android.settings.SECURITY_SETTINGS');
    }
  };

  const toggleEnabled = async (value: boolean) => {
    if (value) {
      // Prompt for biometric to verify capability and permission
      try {
        const result = await LocalAuthentication.authenticateAsync({
          promptMessage: 'Verify biometric identity to enable',
          fallbackLabel: 'Use passcode',
          disableDeviceFallback: true, // Force biometric to ensure it's actually working
        });

        if (result.success) {
          setIsEnabled(true);
          biometricStorage.set(BIOMETRIC_KEY, true);
        } else {
          // Check for error types
          // If user cancels, we don't need to show an alert, just don't toggle
          if (
            result.error === 'user_cancel' ||
            result.error === 'app_cancel' ||
            result.error === 'system_cancel' ||
            result.error === 'user_fallback'
          ) {
            return;
          }

          Alert.alert(
            'Biometric Unavailable',
            'Please make sure Face ID / Touch ID is enabled for DexSpace in your system settings and you have biometrics enrolled.',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Open Settings', onPress: openSystemSettings },
            ],
          );
        }
      } catch (error) {
        console.error('Error during biometric activation:', error);
        Alert.alert('Error', 'An unexpected error occurred while enabling biometric authentication.');
      }
    } else {
      setIsEnabled(false);
      biometricStorage.set(BIOMETRIC_KEY, false);
    }
  };


  return {
    isSupported,
    isEnabled,
    isLoading,
    toggleEnabled,
  };
}

