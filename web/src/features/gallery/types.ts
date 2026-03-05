import { z } from 'zod';
import { GALLERY_ITEM_TYPE, GallerySchema, GetGalleryRequestSchema, GetGalleryResponseSchema } from './schemas';

export type GalleryItemType = z.infer<typeof GALLERY_ITEM_TYPE>;
export type Gallery = z.infer<typeof GallerySchema>;
export type GetGalleryRequest = z.infer<typeof GetGalleryRequestSchema>;
export type GetGalleryResponse = z.infer<typeof GetGalleryResponseSchema>;
