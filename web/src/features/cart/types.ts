import z from 'zod';
import { ProductInCartSchema, ProductsInCartSchema, DeleteProductsInCartSchema, ProductsToCartSchema } from './schemas';

export type ProductInCart = z.infer<typeof ProductInCartSchema>;
export type GetProductsInCart = z.infer<typeof ProductsInCartSchema>;
export type DeleteProductsInCart = z.infer<typeof DeleteProductsInCartSchema>;
export type AddProductsToCart = z.infer<typeof ProductsToCartSchema>;
