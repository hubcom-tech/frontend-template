import z from 'zod';
import { FavoriteProductSchema, GetFavoriteProductsResponseSchema, PostFavoriteProductsSchema, DeleteFavoriteProductsSchema } from './schemas';

export type FavoriteProduct = z.infer<typeof FavoriteProductSchema>;
export type GetFavoriteProductsResponse = z.infer<typeof GetFavoriteProductsResponseSchema>;
export type PostFavoriteProductsRequest = z.infer<typeof PostFavoriteProductsSchema>;
export type DeleteFavoriteProductsRequest = z.infer<typeof DeleteFavoriteProductsSchema>;
