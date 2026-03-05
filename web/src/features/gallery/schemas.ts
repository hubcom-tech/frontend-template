import { z } from 'zod';
import { baseRequestSchema } from '@/shared/common.schemas';

// --- Enums ---

export const GALLERY_ITEM_TYPE = z.nativeEnum({
  IMAGE: 0,
  VIDEO: 1,
} as const);

// --- Sub-schemas ---

export const GallerySchema = z.object({
  id: z.string(),
  mediaUrl: z.string(),
  title: z.string(),
  galleryItemType: GALLERY_ITEM_TYPE,
  isPin: z.boolean(),
  createdDate: z.string(),
});

// --- Request / Response schemas ---

export const GetGalleryRequestSchema = baseRequestSchema.extend({});

export const GetGalleryResponseSchema = z.object({
  items: z.array(GallerySchema),
  totalCount: z.number(),
});
