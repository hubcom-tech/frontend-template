import { signInWithGoogle } from '@/services/auth/google/post-google-access-token';
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';

const SignInWithGoogleSchema = z.object({
  client_id: z.string(),
  client_secret: z.string(),
  grant_type: z.string(),
  google_mobile_ac: z.string(),
  'tenant-id': z.string(),
});

// eslint-disable-next-line import/namespace
export interface SignInWithGoogle extends z.infer<typeof SignInWithGoogleSchema> {}

export function useSignInWithGoogle() {
  const mutate = useMutation({
    mutationKey: ['google-login'],
    mutationFn: (params: SignInWithGoogle) => signInWithGoogle(params),
  });
  return { ...mutate };
}
