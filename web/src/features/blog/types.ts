import z from 'zod';
import {
  BlogSchema,
  GetBlogContentResponseSchema,
  GetBlogsRequestSchema,
  GetBlogsResponseSchema,
  SearchBlogItemSchema,
  SearchBlogRequestSchema,
  SearchBlogResponseSchema,
} from './schemas';

export type Blog = z.infer<typeof BlogSchema>;
export type GetBlogsRequest = z.infer<typeof GetBlogsRequestSchema>;
export type GetBlogsResponse = z.infer<typeof GetBlogsResponseSchema>;
export type GetBlogContentResponse = z.infer<typeof GetBlogContentResponseSchema>;
export type SearchItem = z.infer<typeof SearchBlogItemSchema>;
export type SearchRequest = z.infer<typeof SearchBlogRequestSchema>;
export type SearchResponse = z.infer<typeof SearchBlogResponseSchema>;
