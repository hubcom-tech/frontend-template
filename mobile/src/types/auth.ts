import { z } from 'zod';

export enum GRANT_TYPE {
  EMAIL_OTP = 'email-otp',
  PHONE_OTP = 'phone-otp',
  REFRESH_TOKEN = 'refresh_token',
  FACEBOOK_AC = 'exchange-fb-mobile-to-tenant-token',
  GOOGLE_AC = 'exchange-google-mobile-to-tenant-token',
  APPLE_AC = 'exchange-apple-mobile-to-tenant-token',
}

export enum AuthenticatedProvider {
  LINKED_WALLET_SOL = 0,
  IS_JWT_TOKEN = 1,
  ANONYMOUS = 2,
}

export const AuthenticatedUserVaultSchema = z.object({
  chain: z.string(),
  public_key: z.string(),
  index: z.number(),
});

export type AuthenticatedUserVault = z.infer<typeof AuthenticatedUserVaultSchema>;

export const AuthenticatedUserInfoSchema = z.object({
  _id: z.string().optional(),
  provider: z.nativeEnum(AuthenticatedProvider),
  username: z.string().optional(),
  vaults: z.array(AuthenticatedUserVaultSchema),
  access_token: z.string().optional(),
  isLoggedIn: z.boolean(),
});

export type AuthenticatedUserInfo = z.infer<typeof AuthenticatedUserInfoSchema>;

export default GRANT_TYPE;
