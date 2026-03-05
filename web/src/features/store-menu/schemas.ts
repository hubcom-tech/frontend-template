import { z } from 'zod';
import { SeoExtensionSchema } from '@/features/blog/schemas';

// --- Enums ---

export const STORE_MENU_TYPE = z.nativeEnum({
  LIST_PRODUCTS: 0,
  REDIRECT_ROUTE: 1,
  DROPDOWN: 2,
} as const);

// --- Sub-schemas ---

export const ChildSchema = z.object({
  id: z.string(),
  parentId: z.string(),
  customId: z.string(),
  title: z.string(),
  imageUrl: z.string(),
  itemUrl: z.string(),
  status: z.number(),
  storeMenuType: z.number(),
  order: z.number(),
});

export const SiblingSchema = z.object({
  id: z.string(),
  parentId: z.string(),
  customId: z.string(),
  title: z.string(),
  imageUrl: z.string(),
  itemUrl: z.string(),
  status: z.number(),
  storeMenuType: z.number(),
  order: z.number(),
});

export const ParentSchema = z.object({
  id: z.string(),
  parentId: z.string(),
  customId: z.string(),
  title: z.string(),
  imageUrl: z.string(),
  itemUrl: z.string(),
  status: z.number(),
  storeMenuType: STORE_MENU_TYPE,
  order: z.number(),
});

// --- StoreMenu schema ---

export const StoreMenuSchema = SeoExtensionSchema.extend({
  id: z.string(),
  parentId: z.string(),
  customId: z.string(),
  itemUrl: z.string(),
  status: z.number(),
  storeMenuType: z.number(),
  order: z.number(),
  childs: z.array(ChildSchema),
  siblings: z.array(SiblingSchema),
  parents: z.array(ParentSchema),
  attributeIds: z.array(z.string()),
});

// --- Request schemas ---

export const GetStoreMenusRequestSchema = z.object({
  customId: z.string(),
});

export const GetStoreMenuContentSchema = z.object({
  content: z.string(),
});
