import { baseRequestSchema } from '@/shared/common.schemas';
import { z } from 'zod';

export const CreateProductReviewSchema = z.object({
  rate: z.number(),
  reviewNote: z.string().max(1000),
});

export const ProductReviewSchema = z.object({
  id: z.string(),
  rate: z.number(),
  reviewNote: z.string(),
  createdDate: z.string(),
  tenantCustomerName: z.string(),
});

export const ProductReviewsResponseSchema = z.object({
  totalCount: z.number(),
  items: z.array(ProductReviewSchema),
});

export const GetProductReviewsRequestSchema = baseRequestSchema.extend({
  sourceId: z.string(),
});
