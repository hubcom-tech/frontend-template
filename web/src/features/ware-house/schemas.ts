import z from 'zod';

export const CheckLowStockVariantSchema = z.object({
  variantCustomId: z.string(),
});

export const CheckLowStockVariantResponseSchema = z.object({
  isLowStock: z.boolean(),
});
