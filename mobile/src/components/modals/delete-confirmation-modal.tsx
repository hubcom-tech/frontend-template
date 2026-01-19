import { OctagonAlert } from 'lucide-react-native';
import React from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, Text, TouchableWithoutFeedback, View } from 'react-native';
import { Icons } from '../icons/Icons';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader, AlertDialogTitle,
  AlertDialogTrigger
} from '../ui/alert-dialog';
import { Button } from '../ui/button';
import { useI18n } from '@/providers/i18nProvider';

type ConfirmModalProps = {
  title?: string;
  message?: string;
  children?: React.ReactNode;
  onConfirm: () => void;
  isVerifying?: boolean;
};

export default function DeleteConfirmationModal({
  title,
  message,
  children,
  onConfirm,
  isVerifying = false,
}: ConfirmModalProps) {
  const { t } = useI18n();
  return (
    <AlertDialog>
      {/* <AlertDialogOverlay /> */}
      <AlertDialogTrigger asChild>
        <Button
          variant={'ghost'}
          size={'lg'}
          className="flex w-full flex-row items-center gap-2 rounded-2xl bg-ds-bgCard px-4 py-3 border border-destructive"
        >
          <Icons.Trash color="#fe0000ff" />
          <Text className="font-medium text-destructive">{t('settings.Remove Account')}</Text>
        </Button>
      </AlertDialogTrigger>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <AlertDialogContent className="bg-ds-bgCard w-11/12 max-w-md rounded-2xl p-6 shadow-lg">
            <View className="flex items-center">
              <OctagonAlert size={64} color="#fe0000ff" />
            </View>
            <AlertDialogHeader>
              {title && (
                <AlertDialogTitle>
                  <Text className="font-semibold text-2xl leading-[142%] text-destructive text-center">{title}</Text>
                </AlertDialogTitle>
              )}
              {message && (
                <AlertDialogDescription className="py-2">
                  <Text className="text-ds-textSecondary text-center text-base font-semibold ">{message}</Text>
                </AlertDialogDescription>
              )}
              {children}
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="bg-ds-bgCard rounded-2xl border-2 border-ds-border text-center">
                <Text className="text-ds-textPrimary text-base font-semibold leading-[142%]">{t('common.cancel')}</Text>
              </AlertDialogCancel>
              <AlertDialogAction asChild className="bg-destructive">
                <Button variant={'destructive'} className="rounded-2xl" onPress={onConfirm} disabled={isVerifying}>
                  <Text className="text-ds-textPrimary text-base font-semibold leading-[142%]">
                    {t('common.confirm')}
                  </Text>
                </Button>
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </AlertDialog>
  );
}
