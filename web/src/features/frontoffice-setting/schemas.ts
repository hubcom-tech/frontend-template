import { z } from 'zod';

export const PopupSchema = z.object({
  title: z.string().optional(),
  url: z.string().optional(),
  imageUrl: z.string().optional(),
  mobileImageUrl: z.string().optional(),
});

export const SlideSchema = z.object({
  title: z.string().optional(),
  url: z.string().optional(),
  imageUrl: z.string().optional(),
  mobileImageUrl: z.string().optional(),
});

export const BlogsSettingSchema = z.object({
  id: z.string(),
  title: z.string().optional(),
  imageUrl: z.string().optional(),
});

export const HomeSchema = z.object({
  slides: z.array(SlideSchema),
  popups: z.array(PopupSchema),
  blogs: z.array(BlogsSettingSchema),
});

export const FrontOfficeSchema = z.object({
  home: HomeSchema,
});
