import { useEffect, useState } from 'react';
import { configService } from '@/services/remoteConfig';

/**
 * Hook to access remote config with local fallback
 * - App starts immediately with local configs (non-blocking)
 * - Remote configs are fetched in background and applied when ready
 * - Components re-render automatically when remote configs arrive
 */
export function useRemoteConfig() {
  // Initialize with local configs immediately (non-blocking)
  const [EXPO_PUBLIC_SWAP_MODE, setSwapMode] = useState(configService.EXPO_PUBLIC_SWAP_MODE);
  const [EXPO_PUBLIC_SHOW_BETA_FEATURES_KEY, setShowBetaFeaturesKey] = useState(configService.EXPO_PUBLIC_SHOW_BETA_FEATURES_KEY);

  useEffect(() => {
    // Fetch remote config in background (non-blocking)
    // This runs after component mount, so it doesn't block initial render
    const fetchConfig = async () => {
      try {
        await configService.initialize();
        // Update state when remote config arrives (triggers re-render)
        setSwapMode(configService.EXPO_PUBLIC_SWAP_MODE);
        setShowBetaFeaturesKey(configService.EXPO_PUBLIC_SHOW_BETA_FEATURES_KEY);
      } catch (error) {
        // Error is already handled in configService.initialize()
        // State remains with local configs (fallback)
        console.warn('Remote config fetch failed, using local configs');
      }
    };

    // Fire and forget - doesn't block app startup
    fetchConfig();
  }, []);

  return {
    EXPO_PUBLIC_SWAP_MODE: EXPO_PUBLIC_SWAP_MODE.toString(),
    EXPO_PUBLIC_SHOW_BETA_FEATURES_KEY: EXPO_PUBLIC_SHOW_BETA_FEATURES_KEY === 'true' ? true : false,
  };
}
