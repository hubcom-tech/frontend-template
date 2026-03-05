import { baseRequestSchema } from '@/shared/common.schemas';
import { z } from 'zod';

export const HistorySchema = z.object({
  id: z.string(),
  issuedCurrencyId: z.string(),
  status: z.number(),
  category: z.number(),
  amount: z.number(),
  isNegative: z.number(),
  externalTransactionId: z.string(),
  note: z.string(),
  errorMessage: z.string(),
  issuedCurrencySymbol: z.string(),
  createdDate: z.string(),
  userName: z.string(),
});

export const GetHistoriesResponseSchema = z.object({
  totalCount: z.number(),
  items: z.array(HistorySchema),
});

export const GetHistoriesRequestSchema = baseRequestSchema.extend({
  UserId: z.string().optional(),
});

