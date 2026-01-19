import Constants from 'expo-constants';
import { EXPO_PUBLIC_SWAP_MODE } from "@/lib/env";
import { EXPO_PUBLIC_API_URL,EXPO_PUBLIC_SHOW_BETA_FEATURES_KEY } from "@/lib/env";
type AppConfig = {
  EXPO_PUBLIC_SWAP_MODE: string;
  EXPO_PUBLIC_SHOW_BETA_FEATURES_KEY: string;
};

class ConfigService {
  private static instance: ConfigService;
  // Local configs as fallback defaults
  private readonly localConfig: AppConfig = {
    EXPO_PUBLIC_SWAP_MODE : EXPO_PUBLIC_SWAP_MODE, 
    EXPO_PUBLIC_SHOW_BETA_FEATURES_KEY : EXPO_PUBLIC_SHOW_BETA_FEATURES_KEY.toString()
  };
  // Current config (starts with local, can be overridden by remote)
  private config: AppConfig = {
    EXPO_PUBLIC_SWAP_MODE : EXPO_PUBLIC_SWAP_MODE, 
    EXPO_PUBLIC_SHOW_BETA_FEATURES_KEY : EXPO_PUBLIC_SHOW_BETA_FEATURES_KEY.toString()
  };

  private constructor() {}

  static getInstance(): ConfigService {
    if (!ConfigService.instance) {
      ConfigService.instance = new ConfigService();
    }
    return ConfigService.instance;
  }

  /**
   * Get app version from app.json via expo-constants
   * Supports both new (expoConfig) and legacy (manifest) systems
   * Falls back to '0.0.0' if not available
   */
  private getAppVersion(): string {
    // Try new config system first (Expo SDK 49+)
    if (Constants.expoConfig?.version) {
      return Constants.expoConfig.version;
    }
    // Fallback to legacy manifest system
    if (Constants.manifest?.version) {
      return Constants.manifest.version;
    }
    // Last resort fallback
    return '0.0.0';
  }

  /**
   * Initialize config service (non-blocking)
   * Attempts to fetch remote config and override local configs
   * Falls back to local configs if remote fetch fails
   * 
   * This method is async and can be called without awaiting.
   * The app will start with local configs immediately, and remote
   * configs will be applied when they arrive.
   * 
   * @returns Promise that resolves with the final config (local or remote)
   */
  async initialize(): Promise<AppConfig> {
    try {
      const app_version = this.getAppVersion();
      const response = await fetch(`${EXPO_PUBLIC_API_URL}/api/v1/config/mobile-${app_version}`);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const remoteConfig = await response.json();

      // Override local configs with remote configs (only if remote values exist)
      this.config = {
        EXPO_PUBLIC_SWAP_MODE: remoteConfig?.EXPO_PUBLIC_SWAP_MODE ?? this.localConfig.EXPO_PUBLIC_SWAP_MODE,
        EXPO_PUBLIC_SHOW_BETA_FEATURES_KEY:
          remoteConfig?.EXPO_PUBLIC_SHOW_BETA_FEATURES_KEY ?? this.localConfig.EXPO_PUBLIC_SHOW_BETA_FEATURES_KEY,
      };
      
      return this.config;
    } catch (error) {
      // Fallback to local configs if remote fetch fails
      console.warn('⚠️ Failed to fetch remote config, using local defaults:', error);
      this.config = { ...this.localConfig };
      return this.config;
    }
  }

  get EXPO_PUBLIC_SWAP_MODE(): string {
    return this.config.EXPO_PUBLIC_SWAP_MODE;
  }
  get EXPO_PUBLIC_SHOW_BETA_FEATURES_KEY(): string {
     return this.config.EXPO_PUBLIC_SHOW_BETA_FEATURES_KEY.toString();
  }
}

export const configService = ConfigService.getInstance();
