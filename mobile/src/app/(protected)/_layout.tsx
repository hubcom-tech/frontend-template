import { useAuthenticatedUserInfo } from '@/hooks/use-authenticated-user-info';
import { Redirect, Stack } from 'expo-router';

export default function LocaleLayout() {
  const authenticatedUserInfo = useAuthenticatedUserInfo();
  if (!authenticatedUserInfo?.vaults?.length) {
    return <Redirect href="/(auth)" />;
  }
  return (
    <Stack
      initialRouteName="(drawer)"
      screenOptions={{
        headerShown: false,
        presentation: 'card',
        fullScreenGestureEnabled: true,
        fullScreenGestureShadowEnabled: true,
        gestureEnabled: true,
      }}
    >
      <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
      <Stack.Screen
        name="nested-modal"
        options={{
          presentation: 'modal',
          headerShown: false,
        }}
      />
    </Stack>
  );
}
