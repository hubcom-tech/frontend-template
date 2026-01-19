// components/UpdateDialog.tsx
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Animated } from 'react-native';
import { useCheckUpdaterVersion } from '@/hooks/use-check-updater-version';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogOverlay,
} from '@/components/ui/dialog';
import { EXPO_PUBLIC_HOT_UPDATER_API } from '@/lib/env';
import { Button } from '@/components/ui/button';

export function UpdateModal() {
  const { isUpdateReady, applyUpdate } = useCheckUpdaterVersion({
    serverUrl: EXPO_PUBLIC_HOT_UPDATER_API,
    updateStrategy: 'appVersion',
    checkOnMount: true,
    checkOnForeground: true,
  });

  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (isUpdateReady) {
      setOpen(true);
    }
  }, [isUpdateReady]);

  const handleUpdate = () => {
    setOpen(false);
    // Wait for dialog to close before updating
    setTimeout(() => {
      applyUpdate();
    }, 300);
  };

  const handleRemindLater = () => {
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogOverlay />
      <DialogContent className="bg-ds-bgCard rounded-2xl p-6 shadow-lg">
        <DialogHeader>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🎉</Text>
          </View>

          <DialogTitle className="text-center text-xl font-bold text-ds-textPrimary">Update Available!</DialogTitle>

          <DialogDescription className="text-center text-ds-textSecondary mt-3">
            A new version is ready to install. Get the latest features, improvements, and bug fixes.
          </DialogDescription>

          {/* Version Info */}
          <Text className="text-ds-textSecondary text-xs text-center mt-4">Your app will restart automatically</Text>
        </DialogHeader>

        <DialogFooter className="flex-col gap-3 mt-6">
          <Button
            className="h-[48px] min-h-[48px] min-w-[48px] py-2 px-3 bg-ds-primary rounded-3xl flex self-stretch justify-center items-center"
            onPress={handleUpdate}
          >
            <Text className="text-ds-textPrimary leading-[20px] text-sm">Update Now</Text>
          </Button>

          <DialogClose asChild>
            <Button
              className="h-[48px] min-h-[48px] min-w-[48px] py-2 px-3 bg-ds-bgMain rounded-3xl flex self-stretch justify-center items-center border border-ds-divider"
              onPress={handleRemindLater}
            >
              <Text className="text-ds-textSecondary leading-[20px] text-sm">Remind Me Later</Text>
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1A3A1A',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#28A745',
  },
  icon: {
    fontSize: 40,
  },
  featuresContainer: {
    backgroundColor: '#0F0F0F',
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  featureDivider: {
    height: 1,
    backgroundColor: '#2A2A2A',
  },
  featureIcon: {
    fontSize: 20,
  },
  progressContainer: {
    width: '100%',
    marginTop: 16,
  },
  progressBar: {
    width: '100%',
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#28A745',
  },
});
