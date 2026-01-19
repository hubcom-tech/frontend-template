import { z } from 'zod';

export const ProductSchema = z.object({
  _id: z.string(),
  name: z.string(),
  symbol: z.string(),
  decimals: z.number(),
  contract_address: z.string(),
  logo: z.string().optional(),
  price: z.number().optional().default(0),
  balance: z.number().optional().default(0),
  chain: z.string().optional(), // 'solana' | 'ethereum' etc.
});

export type Product = z.infer<typeof ProductSchema>;

export const ProductResponseSchema = ProductSchema; // Alias for compatibility if needed
export type ProductResponse = Product;
