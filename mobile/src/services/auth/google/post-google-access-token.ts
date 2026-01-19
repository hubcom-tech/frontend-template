import { SignInWithGoogle } from '@/hooks/auth/use-sign-in-google';
import axiosAuthService from '@/lib/auth-axios';

interface IdentityTokenResponse {
  access_token: string;
  token_type: string;
  expires_in?: number;
  refresh_token?: string;
  scope?: string;
}
export const signInWithGoogle = async (params: SignInWithGoogle): Promise<IdentityTokenResponse> => {
  const response = await axiosAuthService.post<IdentityTokenResponse>(`/connect/token`, params);
  return {
    ...response,
  } as unknown as IdentityTokenResponse;
};
