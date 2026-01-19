import { z } from 'zod';

export const BlogSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'Title is required'),
  excerpt: z.string().min(1, 'Excerpt is required'),
  content: z.string().min(1, 'Content is required'),
  author: z.string().min(1, 'Author is required'),
  date: z.string().datetime(), // ISO 8601 date string
  image: z.string().url('Invalid image URL'),
  tags: z.array(z.string()),
});

export const CreateBlogSchema = BlogSchema.omit({ id: true });

export const UpdateBlogSchema = BlogSchema.partial().omit({ id: true });
