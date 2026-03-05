import { z } from 'zod';
import { baseRequestSchema } from '@/shared/common.schemas';
import { SeoExtensionSchema } from '@/features/blog/schemas';

// --- Enums ---

export const PRODUCT_CATEGORIES = z.enum(['12', '14', '15', '16', '17']);

export const PRODUCT_STATUS = z.nativeEnum({ ACTIVE: 1, INACTIVE: 0 } as const);

export const GALLERY_ITEM_TYPE = z.nativeEnum({ IMAGE: 0, VIDEO: 1 } as const);

// --- Sub-schemas ---

export const ImageSchema = z.object({
  small: z.string(),
  medium: z.string(),
  origin: z.string(),
});

export const AttributeSchema = z.object({
  id: z.string(),
  customId: z.number(),
  name: z.string(),
  value: z.string(),
});

export const AttributeGroupSchema = z.object({
  id: z.string(),
  customId: z.number(),
  name: z.string(),
  attributes: z.array(AttributeSchema),
});

export const GallerySchema = z.object({
  id: z.string(),
  mediaUrl: z.string(),
  title: z.string(),
  galleryItemType: GALLERY_ITEM_TYPE,
  isPin: z.boolean(),
  createdDate: z.string(),
});

export const VariantSchema = z.object({
  id: z.string(),
  customId: z.string(),
  price: z.number(),
  regularPrice: z.number(),
  title: z.string(),
  tagName: z.string().optional(),
  tagColor: z.string().optional(),
  attributeGroups: z.array(AttributeGroupSchema),
});

// --- Product schemas ---

export const ProductSchema = SeoExtensionSchema.extend({
  id: z.string(),
  itemUrl: z.string(),
  customId: z.string(),
  price: z.number(),
  regularPrice: z.number(),
  isPriceImpact: z.boolean(),
  storeSettings: z.string(),
  isFromOtherTenant: z.boolean(),
  images: z.array(ImageSchema),
  attributeGroups: z.array(AttributeGroupSchema),
  variants: z.array(VariantSchema),
  totalReviews: z.number(),
  reviewStatFiveScale: z.number(),
  brandName: z.string(),
  updatedDate: z.string(),
  status: PRODUCT_STATUS,
  galleries: z.array(GallerySchema),
});

export const GetProductsRequestSchema = baseRequestSchema.extend({
  TagIds: z.array(z.string()).optional(),
  AttributeIds: z.array(z.string()).optional(),
  StoreMenuId: z.string().optional(),
  AttributeOIds: z.array(z.number()).optional(),
  StoreMenuOId: z.number().optional(),
  MaxPrice: z.number().optional(),
  MinPrice: z.number().optional(),
  ProductIds: z.array(z.string()).optional(),
});

export const GetProductsResponseSchema = z.object({
  items: z.array(ProductSchema),
  totalCount: z.number(),
});

export const GetProductRequestSchema = z.object({
  customId: z.string(),
  UniqueId: z.string().optional(),
});

export const GetProductContentRequestSchema = z.object({
  customId: z.string(),
  UniqueId: z.string().optional(),
});

export const GetProductContentResponseSchema = z.object({
  content: z.string(),
});

export const SearchProductByImageRequestSchema = z.object({
  searchImage: z.array(z.any()).optional(),
  searchImagePath: z.string().optional(),
  maxResults: z.number(),
});

export const ProductImageSearchResultSchema = z.object({
  ids: z.array(z.string()),
  searchImageUrl: z.string(),
});

export const GetRecommendProductsRequestSchema = baseRequestSchema.extend({
  RecommendSameBrandOfProductId: z.string().optional(),
  RecommendSameCategoryOfProductId: z.string().optional(),
  TagIds: z.array(z.string()).optional(),
  AttributeIds: z.array(z.string()).optional(),
  StoreMenuId: z.string().optional(),
  AttributeOIds: z.array(z.number()).optional(),
  StoreMenuOId: z.number().optional(),
  MaxPrice: z.number().optional(),
  MinPrice: z.number().optional(),
});

export const GetRecommendProductsResponseSchema = z.object({
  items: z.array(ProductSchema),
  totalCount: z.number(),
});
