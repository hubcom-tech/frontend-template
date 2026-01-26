import z from 'zod';
import { CreateProductSchema, ProductSchema, UpdateProductSchema } from './schemas';

export type Product = z.infer<typeof ProductSchema>;
export type CreateProductDTO = z.infer<typeof CreateProductSchema>;
export type UpdateProductDTO = z.infer<typeof UpdateProductSchema>;
