import { z } from 'zod';
import { baseRequestSchema } from '@/shared/common.schemas';

// --- Enums ---

export const ACCOUNT_BALANCE_TRANSACTION_CATEGORY = z.nativeEnum({
  UNDEFINE: 0,
  DEPOSIT: 1,
  WITHDRAW: 2,
  SPENT: 3,
} as const);

export const ACCOUNT_BALANCE_TRANSACTION_STATUS = z.nativeEnum({
  NEW: 0,
  PROCESSING: 1,
  DONE: 2,
  ERROR: 3,
} as const);

// --- Sub-schemas ---

export const AccountBalanceSchema = z.object({
  id: z.string(),
  accountId: z.string(),
  issuedCurrencyId: z.string(),
  balance: z.number(),
  issuedCurrencySymbol: z.string(),
});

export const AccountBalanceTransactionSchema = z.object({
  id: z.string(),
  accountId: z.string(),
  issuedCurrencyId: z.string(),
  status: ACCOUNT_BALANCE_TRANSACTION_STATUS,
  amount: z.number(),
  isNegative: z.boolean(),
  externalTransactionId: z.string(),
  note: z.string(),
  errorMessage: z.string(),
  issuedCurrencySymbol: z.string(),
  createdDate: z.string(),
});

// --- Request / Response schemas ---

export const GetAccountBalancesResponseSchema = z.object({
  totalCount: z.number(),
  items: z.array(AccountBalanceSchema),
});

export const GetAccountBalanceTransactionsRequestSchema = baseRequestSchema.extend({
  IssuedCurrencyId: z.string().optional(),
  Category: ACCOUNT_BALANCE_TRANSACTION_CATEGORY.optional(),
  Status: ACCOUNT_BALANCE_TRANSACTION_STATUS.optional(),
  IsNegative: z.boolean().optional(),
});

export const GetAccountBalanceTransactionsResponseSchema = z.object({
  totalCount: z.number(),
  items: z.array(AccountBalanceTransactionSchema),
});
