import { z } from 'zod';

export const BankInfoSchema = z.object({
  bankLogo: z.string().optional(),
  bankNumber: z.string(),
  bankName: z.string(),
  accountNumber: z.string(),
  accountName: z.string(),
});

