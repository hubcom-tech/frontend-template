import { z } from 'zod';
import {
  GetGiftCardsRequestSchema,
  GetGiftCardsResponseSchema,
  GiftCardSchema,
  GetGiftCardOrdersRequestSchema,
  GetGiftCardOrdersResponseSchema,
  GiftCardOrderSchema,
  CreateGiftCardOrderSchema,
} from './schemas';

export type GiftCard = z.infer<typeof GiftCardSchema>;
export type GetGiftCardsRequest = z.infer<typeof GetGiftCardsRequestSchema>;
export type GetGiftCardsResponse = z.infer<typeof GetGiftCardsResponseSchema>;

export type GiftCardOrder = z.infer<typeof GiftCardOrderSchema>;
export type GetGiftCardOrdersRequest = z.infer<typeof GetGiftCardOrdersRequestSchema>;
export type GetGiftCardOrdersResponse = z.infer<typeof GetGiftCardOrdersResponseSchema>;

export type CreateGiftCardOrder = z.infer<typeof CreateGiftCardOrderSchema>;
