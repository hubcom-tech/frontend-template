import { baseRequestSchema } from '@/shared/common.schemas';
import { z } from 'zod';

export const AboutSchema = z.object({
  title: z.string(),
  headline: z.string(),
  url: z.string(),
  imageUrl: z.string(),
  description: z.string(),
});

export const MentionSchema = z.object({
  title: z.string(),
  headline: z.string(),
  url: z.string(),
  imageUrl: z.string(),
  description: z.string(),
});

export const SeoExtensionSchema = z.object({
  title: z.string(),
  description: z.string(),
  imageUrl: z.string(),
  metaTitle: z.string(),
  metaDescription: z.string(),
  metaKeywords: z.array(z.string()),
  metaCanonical: z.string(),
  metaCrawlMode: z.number(),
  additionalType: z.array(z.string()),
  sameAs: z.array(z.string()),
  isBasedOn: z.array(z.string()),
  wordCount: z.number(),
  about: z.array(AboutSchema),
  mention: z.array(MentionSchema),
  author: z.string(),
});

export const BlogSchema = SeoExtensionSchema.extend({
  id: z.string(),
  itemUrl: z.string(),
  customId: z.string(),
  createdDate: z.string(),
  updatedDate: z.string(),
  categoryName: z.string(),
  categoryUrl: z.string(),
  blogCategoryId: z.string(),
});

export const GetBlogsRequestSchema = baseRequestSchema.extend({
  blogCategoryId: z.string().optional(),
  blogIds: z.array(z.string()).optional(),
  languageCode: z.string().optional(),
});

export const GetBlogsResponseSchema = z.object({
  items: z.array(BlogSchema),
  totalCount: z.number(),
});

export const GetBlogContentResponseSchema = z.object({
  content: z.string(),
});

export const SearchBlogItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  itemUrl: z.string(),
  imageUrl: z.string(),
  type: z.string(),
  customId: z.string(),
});

export const SearchBlogRequestSchema = z.object({
  k: z.string(),
  Size: z.number().optional(),
  languageCode: z.string().optional(),
});

export const SearchBlogResponseSchema = z.object({
  items: z.array(SearchBlogItemSchema),
  searchTerm: z.string(),
  size: z.number(),
  tenantId: z.string(),
});
