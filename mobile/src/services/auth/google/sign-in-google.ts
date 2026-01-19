import { useAuth } from '@/contexts/auth';
import { useSignInWithGoogle } from '@/hooks/auth/use-sign-in-google';
import {
  EXPO_PUBLIC_IDENTITY_SERVER_CLIENT_ID,
  EXPO_PUBLIC_IDENTITY_SERVER_CLIENT_SECRET,
  EXPO_PUBLIC_IDENTITY_SERVER_TENANT,
  EXPO_PUBLIC_IOS_CLIENT_ID,
} from '@/lib/env';
import { ROUTER_NAME } from '@/lib/router-name';
import GRANT_TYPE, { AuthenticatedProvider } from '@/types/auth';

import {
  GoogleSignin,
  isErrorWithCode,
  isSuccessResponse,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { router } from 'expo-router';
import Toast from 'react-native-toast-message';


export default function GoogleSignIn() {
  GoogleSignin.configure({
    scopes: ['email', 'profile'],
    iosClientId: EXPO_PUBLIC_IOS_CLIENT_ID,
  });
  const { mutate: mutateSignInWithGoogle } = useSignInWithGoogle();
  const { setUser } = useAuth();
  const signInWithGoogleAuth = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      if (!isSuccessResponse(response)) {
        Toast.show({
          type: 'error',
          text1: 'Login failed',
          //@ts-ignore
          text2: response.error,
        });
        return;
      }
      const tokens = await GoogleSignin.getTokens();
      if (!tokens?.accessToken) {
        Toast.show({
          type: 'error',
          text1: 'Login failed',
          //@ts-ignore
          text2: 'No token found',
        });
        return;
      }
      mutateSignInWithGoogle(
        {
          'tenant-id': EXPO_PUBLIC_IDENTITY_SERVER_TENANT,
          client_id: EXPO_PUBLIC_IDENTITY_SERVER_CLIENT_ID,
          client_secret: EXPO_PUBLIC_IDENTITY_SERVER_CLIENT_SECRET,
          google_mobile_ac: tokens.accessToken,
          grant_type: GRANT_TYPE.GOOGLE_AC,
        },
        {
          onSuccess: async (data) => {
            setUser({
              access_token: data.access_token,
              isLoggedIn: true,
              provider: AuthenticatedProvider.IS_JWT_TOKEN,
              vaults: [],
            });
            Toast.show({
              type: 'success',
              text1: 'Signed in successfully',
            });

            router.push({ pathname: ROUTER_NAME.PROTECTED.TABS.DASHBOARD } as any);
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
    } catch (error) {
      if (isErrorWithCode(error)) {
        switch (error.code) {
          case statusCodes.IN_PROGRESS:
            Toast.show({
              type: 'info',
              text1: 'Processing',
              text2: 'Please wait...',
            });
            break;
          case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
            Toast.show({
              type: 'error',
              text1: 'Google Play Services error',
              text2: 'Please update Google Play Services',
            });
            break;
          case statusCodes.SIGN_IN_CANCELLED:
            Toast.show({
              type: 'info',
              text1: 'Sign in cancelled',
              text2: 'You have cancelled the sign in process',
            });
            break;
          default:
            Toast.show({
              type: 'error',
              text1: 'Sign in error',
              text2: 'An error occurred, please try again',
            });
        }
      } else {
        Toast.show({
          type: 'error',
          text1: 'Unknown error',
          text2: 'An error occurred in the sign in process',
        });
        console.error('Google Sign-In Error:', error);
      }
    }
  };
  return { signInWithGoogleAuth };
}
