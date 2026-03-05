import { baseRequestSchema } from '@/shared/common.schemas';
import z from 'zod';

export const GiftCardSchema = z.object({
  id: z.string(),
  customId: z.string(),
  name: z.string(),
  currencyId: z.string(),
  currencySymbol: z.string(),
  amount: z.number(),
  description: z.string(),
  imageUrl: z.string(),
  sellPrice: z.number(),
  buyPrice: z.number(),
  status: z.boolean(),
});

export const GetGiftCardsRequestSchema = baseRequestSchema.extend({});

export const GetGiftCardsResponseSchema = z.object({
  items: z.array(GiftCardSchema),
  totalCount: z.number(),
});

export const GiftCardOrderSchema = z.object({
  id: z.string(),
  customId: z.string(),
  receiveUserId: z.string().nullish(),
  receiveUserName: z.string().nullish(),
  giftCardId: z.string(),
  giftCardName: z.string(),
  giftCardImageUrl: z.string().nullish(),
  pointsPerCard: z.number(),
  currencyId: z.string(),
  currencySymbol: z.string(),
  amount: z.number(),
  sellPrice: z.number(),
  fullCharge: z.number(),
  discountCost: z.number(),
  finalCharge: z.number(),
  cashPaid: z.number(),
  creditCardPaid: z.number(),
  bankTransferPaid: z.number(),
  totalPaid: z.number(),
  paymentDueDate: z.date(),
  status: z.number(),
  createdDate: z.string(),
  updatedDate: z.string().nullish(),
});

export const GetGiftCardOrdersRequestSchema = baseRequestSchema.extend({
  ReceiveUserId: z.string().optional(),
  GiftCardId: z.string().optional(),
  CustomId: z.string().optional(),
  Status: z.number().optional(),
});

export const GetGiftCardOrdersResponseSchema = z.object({
  items: z.array(GiftCardOrderSchema),
  totalCount: z.number(),
});

export const CreateGiftCardOrderSchema = z.object({
  giftCardId: z.string(),
  amount: z.number(),
  sellPrice: z.number(),
  discountCost: z.number().optional(),
})