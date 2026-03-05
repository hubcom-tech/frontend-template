import z from 'zod';

export const PostFavoriteProductsSchema = z.object({
  requests: z.array(
    z.object({
      tenantProductId: z.string(),
    }),
  ),
});

export const DeleteFavoriteProductsSchema = z.object({
  requests: z.array(
    z.object({
      tenantProductId: z.string(),
    }),
  ),
})

export const FavoriteProductSchema = z.object({
  id: z.string(),
  title: z.string(),
  imageUrl: z.string(),
  itemUrl: z.string(),
  customId: z.string(),
  price: z.number(),
  regularPrice: z.number(),
  storeSettings: z.string(),
  isFromOtherTenant: z.boolean(),
});

export const GetFavoriteProductsResponseSchema = z.object({
  items: z.array(FavoriteProductSchema),
  totalCount: z.number(),
});
