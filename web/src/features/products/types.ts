import z from 'zod';
import {
  ProductSchema,
  GetProductsRequestSchema,
  GetProductsResponseSchema,
  GetProductRequestSchema,
  GetProductContentResponseSchema,
  GetProductContentRequestSchema,
  SearchProductByImageRequestSchema,
  ProductImageSearchResultSchema,
  GetRecommendProductsResponseSchema,
  GetRecommendProductsRequestSchema,
} from './schemas';

export type Product = z.infer<typeof ProductSchema>;
export type GetProductsRequest = z.infer<typeof GetProductsRequestSchema>;
export type GetProductsResponse = z.infer<typeof GetProductsResponseSchema>;
export type GetProductRequest = z.infer<typeof GetProductRequestSchema>;
export type GetProductContentRequest = z.infer<typeof GetProductContentRequestSchema>;
export type GetProductContentResponse = z.infer<typeof GetProductContentResponseSchema>;
export type SearchProductByImageRequest = z.infer<typeof SearchProductByImageRequestSchema>;
export type ProductImageSearchResult = z.infer<typeof ProductImageSearchResultSchema>;
export type GetRecommendProductsRequest = z.infer<typeof GetRecommendProductsRequestSchema>;
export type GetRecommendProductsResponse = z.infer<typeof GetRecommendProductsResponseSchema>;
