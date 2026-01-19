import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogOverlay,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from './ui/dialog';
import { Button } from './ui/button';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeOut, ZoomIn, ZoomOut } from 'react-native-reanimated';

type StatusType = 'success' | 'error';

type ConfirmModalProps = {
  title?: string;
  type?: StatusType;
  message?: string;
  children?: React.ReactNode;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function ModalPoppup({
  title,
  type,
  message,
  children,
  isOpen,
  onOpenChange,
}: ConfirmModalProps) {
  const iconName = type === 'success' ? 'checkmark-circle' : 'close-circle';
  const iconColor = type === 'success' ? '#10B981' : '#EF4444';

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogOverlay className="backdrop-blur-sm" />

      <Animated.View
        entering={FadeIn.duration(200).springify().damping(15)}
        exiting={FadeOut.duration(150)}
        style={{ width: '100%', alignItems: 'center' }}
      >
        <DialogContent className="bg-ds-bgCard w-11/12 max-w-md rounded-2xl p-6 shadow-lg z-50">
          <View className="items-center justify-center">
            <Ionicons name={iconName} size={64} color={iconColor} />
          </View>

          <DialogHeader>
            {title && (
              <DialogTitle>
                <Text className="text-ds-textPrimary font-semibold text-2xl text-center">{title}</Text>
              </DialogTitle>
            )}
            {message && (
              <DialogDescription>
                <Text className="text-ds-textSecondary font-semibold text-base text-center">{message}</Text>
              </DialogDescription>
            )}
            {children}
          </DialogHeader>

          <DialogFooter>
            <DialogClose>
              <Button
                className="bg-ds-primary px-4 py-2 rounded-2xl"
                onPress={() => onOpenChange(false)}
              >
                <Text className="text-ds-textPrimary font-semibold text-base text-center">Close</Text>
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Animated.View>
    </Dialog>
  );
}
