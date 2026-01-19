import { signInWithApple } from '@/services/auth/apple/post-apple-access-token';
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';

const SignInWithAppleSchema = z.object({
  client_id: z.string(),
  client_secret: z.string(),
  grant_type: z.string(),
  apple_mobile_ac: z.string(),
  family_name: z.string(),
  given_name: z.string(),
});

// eslint-disable-next-line import/namespace
export interface SignInWithApple extends z.infer<typeof SignInWithAppleSchema> {}

export function useSignInWithApple() {
  const mutate = useMutation({
    mutationKey: ['apple-login'],
    mutationFn: (params: SignInWithApple) => signInWithApple(params),
  });
  return { ...mutate };
}
