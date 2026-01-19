import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { useAuthenticatedUserInfo } from '@/hooks/use-authenticated-user-info';
import { Redirect, router } from 'expo-router';
import React from 'react';
import { Platform, Text, View } from 'react-native';

import { LanguageSwitcher } from '@/components/language-switcher';
import { useI18n } from '@/providers/i18nProvider';
import GoogleSignIn from '@/services/auth/google/sign-in-google';
import SignInWithApple from '@/services/auth/apple/sign-in-apple';
const Index = () => {
  const authenticatedUserInfo = useAuthenticatedUserInfo();
  const dashboardPath = '/(public)/(tabs)/dashboard';

  // if (!authenticatedUserInfo?.isLoggedIn) {
  //   return <Login />;
  // }
  return <Redirect href={dashboardPath} />;
};

export default Index;

function Login() {
  const { t } = useI18n(); 

const { signInWithApple } = SignInWithApple();
    const { signInWithGoogleAuth } = GoogleSignIn();
  return (
    <View className="inset-0 flex-1">
      <View className="absolute z-40 top-4 right-4">
        <LanguageSwitcher />
      </View>
      <View className="absolute z-40 bottom-0 left-0 right-0 flex-1 flex-col items-center justify-between px-4">
        <View className="flex-1 w-full">
            <View className="w-full gap-4 items-center flex-1">
                {Platform.OS === 'ios' && (
                    <Button 
                        className="w-full" 
                        variant="default"
                        onPress={signInWithApple}
                    >
                        <Text>Sign in with Apple</Text>
                    </Button>
                )}

                <Button 
                    className="w-full"
                    variant="default"
                    onPress={signInWithGoogleAuth}
                >
                    <Text>Sign in with Google</Text>
                </Button>
            </View>
        
        </View>
        <Footer />
      </View>
    </View>
  );
}
