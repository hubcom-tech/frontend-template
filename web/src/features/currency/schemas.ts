import { z } from 'zod';
import { baseRequestSchema } from '@/shared/common.schemas';

// --- Sub-schemas ---

export const CurrencySchema = z.object({
  id: z.string(),
  symbol: z.string(),
  name: z.string(),
  description: z.string(),
});

// --- Request / Response schemas ---

export const GetCurrenciesRequestSchema = baseRequestSchema.extend({});

export const GetCurrenciesResponseSchema = z.object({
  totalCount: z.number(),
  items: z.array(CurrencySchema),
});

export const ConvertCurrencyRequestSchema = z.object({
  BaseCurrencyId: z.string(),
  QuoteCurrencyId: z.string(),
  Amount: z.number(),
});

export const ConvertCurrencyResponseSchema = z.object({
  redeemedAmount: z.number(),
  baseCurrencyId: z.string(),
  quoteCurrencyId: z.string(),
  amount: z.number(),
});
