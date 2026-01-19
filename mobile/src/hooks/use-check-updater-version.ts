import { useCallback, useEffect, useState } from 'react';
import { HotUpdater, getUpdateSource } from '@hot-updater/react-native';
import { AppState } from 'react-native';

interface UseHotUpdaterOptions {
  serverUrl: string;
  updateStrategy: 'appVersion' | 'fingerprint';
  checkOnMount?: boolean;
  checkOnForeground?: boolean;
  requestHeaders?: Record<string, string>;
}

export function useCheckUpdaterVersion(options: UseHotUpdaterOptions) {
  const {
    serverUrl,
    updateStrategy,
    checkOnMount = false,
    checkOnForeground = false,
    requestHeaders,
  } = options;

  const [isUpdateReady, setIsUpdateReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkAndUpdate = useCallback(async () => {
    try {
      if (HotUpdater.isUpdateDownloaded()) {
        setIsUpdateReady(true);
        return;
      }

      setError(null);

      const updateInfo = await HotUpdater.checkForUpdate({
        source: getUpdateSource(serverUrl, { updateStrategy }),
        requestHeaders,
      });

      if (!updateInfo) return;

      const ok = await updateInfo.updateBundle();

      if (!ok) {
        setError('Failed to download update');
        return;
      }

      setIsUpdateReady(true);

      if (updateInfo.shouldForceUpdate) {
        await HotUpdater.reload();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed');
    }
  }, [serverUrl, updateStrategy, requestHeaders]);

  const applyUpdate = useCallback(async () => {
    try {
      await HotUpdater.reload();
    } catch {
      setError('Failed to apply update');
    }
  }, []);

  useEffect(() => {
    if (checkOnMount) checkAndUpdate();
  }, [checkOnMount, checkAndUpdate]);

  useEffect(() => {
    if (!checkOnForeground) return;

    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        checkAndUpdate();
      }
    });

    return () => sub.remove();
  }, [checkOnForeground, checkAndUpdate]);

  return {
    isUpdateReady,
    error,
    checkForUpdate: checkAndUpdate,
    applyUpdate,
  };
}
