import { SignInWithApple } from '@/hooks/auth/use-sign-in-apple';
import axiosAuthService from '@/lib/auth-axios';

interface IdentityTokenResponse {
  access_token: string;
  token_type: string;
  expires_in?: number;
  refresh_token?: string;
  scope?: string;
}
export const signInWithApple = async (params: SignInWithApple): Promise<IdentityTokenResponse> => {
  const response = await axiosAuthService.post<IdentityTokenResponse>(`/connect/token`, params);

  return {
    ...response,
  } as unknown as IdentityTokenResponse;
};
