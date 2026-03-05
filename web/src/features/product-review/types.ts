import { z } from 'zod';
import {
  CreateProductReviewSchema,
  GetProductReviewsRequestSchema,
  ProductReviewSchema,
  ProductReviewsResponseSchema,
} from './schemas';

export type CreateProductReviewRequest = z.infer<typeof CreateProductReviewSchema>;
export type ProductReview = z.infer<typeof ProductReviewSchema>;
export type ProductReviewsResponse = z.infer<typeof ProductReviewsResponseSchema>;

export type GetProductReviewsRequest = z.infer<typeof GetProductReviewsRequestSchema>;
