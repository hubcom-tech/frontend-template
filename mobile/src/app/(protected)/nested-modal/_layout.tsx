import { Stack } from 'expo-router';
import { useI18n } from '@/providers/i18nProvider';

export default function Layout() {
  return (
    <>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack>
    </>
  );
}
