import { z } from 'zod';

export const ProductSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Name is required'),
  description: z.string().min(1, 'Description is required'),
  price: z.number().min(0, 'Price must be positive'),
  image: z.string().url('Invalid image URL'),
  category: z.string().min(1, 'Category is required'),
});


export const CreateProductSchema = ProductSchema.omit({ id: true });

export const UpdateProductSchema = ProductSchema.partial().omit({ id: true });
