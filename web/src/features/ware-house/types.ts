import z from 'zod';
import { CheckLowStockVariantResponseSchema, CheckLowStockVariantSchema } from './schemas';

export type CheckLowStockVariant = z.infer<typeof CheckLowStockVariantSchema>;
export type CheckLowStockVariantResponse = z.infer<typeof CheckLowStockVariantResponseSchema>;
