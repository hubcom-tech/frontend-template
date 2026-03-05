import z from 'zod';
import {
  CurrencySchema,
  GetCurrenciesRequestSchema,
  GetCurrenciesResponseSchema,
  ConvertCurrencyRequestSchema,
  ConvertCurrencyResponseSchema,
} from './schemas';

export type Currency = z.infer<typeof CurrencySchema>;
export type GetCurrenciesRequest = z.infer<typeof GetCurrenciesRequestSchema>;
export type GetCurrenciesResponse = z.infer<typeof GetCurrenciesResponseSchema>;
export type ConvertCurrencyRequest = z.infer<typeof ConvertCurrencyRequestSchema>;
export type ConvertCurrencyResponse = z.infer<typeof ConvertCurrencyResponseSchema>;
