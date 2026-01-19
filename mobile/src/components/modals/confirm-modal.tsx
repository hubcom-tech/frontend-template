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
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Text } from 'react-native';

type ConfirmModalProps = {
  title?: string;
  message?: string;
  children?: React.ReactNode;
  onConfirm: () => void;
};

export default function ConfirmModal({ title, message, children, onConfirm }: ConfirmModalProps) {
  return (
    <Dialog>
      <DialogOverlay />
      <DialogContent className="bg-ds-bgCard w-11/12 max-w-md rounded-2xl p-6 shadow-lg">
        <DialogHeader>
          {title && <DialogTitle>{title}</DialogTitle>}
          {message && <DialogDescription>{message}</DialogDescription>}
          {children}
        </DialogHeader>

        <DialogFooter>
          <DialogClose>
            <Text className="text-ds-textPrimary">Cancel</Text>
          </DialogClose>
          <Button variant="destructive" onPress={onConfirm}>
            <Text className="text-ds-textPrimary">Confirm</Text>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
