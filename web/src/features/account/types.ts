import z from 'zod';
import { accountSchema, UpdateAccountSchema, userSchema } from './schemas';

export type Account = z.infer<typeof accountSchema>;
export type UpdateAccount = z.infer<typeof UpdateAccountSchema>;
export type User = z.infer<typeof userSchema>;