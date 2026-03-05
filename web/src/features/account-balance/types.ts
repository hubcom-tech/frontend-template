import z from 'zod';
import {
  AccountBalanceSchema,
  AccountBalanceTransactionSchema,
  GetAccountBalancesResponseSchema,
  GetAccountBalanceTransactionsRequestSchema,
  GetAccountBalanceTransactionsResponseSchema,
} from './schemas';

export type AccountBalance = z.infer<typeof AccountBalanceSchema>;
export type AccountBalanceTransaction = z.infer<typeof AccountBalanceTransactionSchema>;
export type GetAccountBalancesResponse = z.infer<typeof GetAccountBalancesResponseSchema>;
export type GetAccountBalanceTransactionsRequest = z.infer<typeof GetAccountBalanceTransactionsRequestSchema>;
export type GetAccountBalanceTransactionsResponse = z.infer<typeof GetAccountBalanceTransactionsResponseSchema>;
