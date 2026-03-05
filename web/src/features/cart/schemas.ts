import { z } from 'zod';

// --- Sub-schemas ---

export const ProductInCartSchema = z.object({
  tenantProductVariantId: z.string(),
  tenantProductVariantCustomId: z.string().optional(),
  tenantProductVariantTitle: z.string().optional(),
  title: z.string(),
  imageUrl: z.string(),
  itemUrl: z.string(),
  customId: z.string(),
  tenantProductCustomId: z.string(),
  price: z.number(),
  regularPrice: z.number(),
  isPriceImpact: z.boolean(),
  amount: z.number(),
  brandName: z.string(),
  isUnableToBuy: z.boolean().optional(),
  tenantProductId: z.string().optional(),
});

// --- Response schemas ---

export const ProductsInCartSchema = z.object({
  totalCount: z.number(),
  items: z.array(ProductInCartSchema),
});

// --- Request schemas ---

export const DeleteProductsInCartSchema = z.object({
  requests: z.array(
    z.object({
      tenantProductVariantId: z.string(),
    }),
  ),
});

export const ProductsToCartSchema = z.object({
  requests: z.array(
    z.object({
      tenantProductId: z.string(),
      tenantProductVariantId: z.string(),
      amount: z.number(),
    }),
  ),
});
