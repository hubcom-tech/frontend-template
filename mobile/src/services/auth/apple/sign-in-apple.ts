import { useAuth } from '@/contexts/auth';
import { useSignInWithApple } from '@/hooks/auth/use-sign-in-apple';
import { EXPO_PUBLIC_IDENTITY_SERVER_CLIENT_ID, EXPO_PUBLIC_IDENTITY_SERVER_CLIENT_SECRET } from '@/lib/env';
import GRANT_TYPE, { AuthenticatedProvider } from '@/types/auth';
import * as AppleAuthentication from 'expo-apple-authentication';
import { router } from 'expo-router';
import Toast from 'react-native-toast-message';

import { ROUTER_NAME } from '@/lib/router-name';
export default function SignInWithApple() {
  const { setUser } = useAuth();
  const { mutate: mutateSignInWithApple } = useSignInWithApple();

  const signInWithApple = async () => {
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
        ],
      });
      if (!credential.identityToken) return;
      mutateSignInWithApple(
        {
          client_id: EXPO_PUBLIC_IDENTITY_SERVER_CLIENT_ID,
          client_secret: EXPO_PUBLIC_IDENTITY_SERVER_CLIENT_SECRET,
          apple_mobile_ac: credential?.identityToken || '',
          grant_type: GRANT_TYPE.APPLE_AC,
          family_name: credential?.fullName?.familyName || '',
          given_name: credential?.fullName?.givenName || '',
        },
        {
          onSuccess: async (data) => {
            setUser({
              isLoggedIn: true,
              access_token: (data as any).access_token,
              provider: AuthenticatedProvider.IS_JWT_TOKEN,
              vaults: [],
            });

            router.push({
              pathname: ROUTER_NAME.LOGIN.AUTH_EMAIL_UPSERT_ACCOUNT as any,
            });
          },
          onError: (error) => {
            Toast.show({
              type: 'error',
              text1: 'Sign in failed',
              //@ts-ignore
              text2: error.error_description,
            });
          },
        },
      );
    } catch (error: any) {
      if (error.code === 'ERR_REQUEST_CANCELED') {
        console.log('User canceled the login process');
      } else {
        console.error('Error signing in with Apple:', error);
      }
    }
  };

  return { signInWithApple };
}
