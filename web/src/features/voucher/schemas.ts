import { baseRequestSchema } from '@/shared/common.schemas';
import z from 'zod';

export const VoucherSchema = z.object({
  id: z.string(),
  voucherSegmentCustomerId: z.string().optional(),
  code: z.string(),
  name: z.string(),
  description: z.string(),
  type: z.number(),
  value: z.number(),
  isPercent: z.boolean(),
  maxDiscount: z.number(),
  currencyId: z.string(),
  validFrom: z.string(),
  validTo: z.string(),
  status: z.number(),
  totalPublish: z.number(),
  latestPublish: z.string(),
  discountAmount: z.number(),
});

export const GetVouchersRequestSchema = baseRequestSchema.extend({
  type: z.number().optional(),
  status: z.number().optional(),
  validFrom: z.string().optional(),
  validTo: z.string().optional(),
  customerId: z.string().optional(),
  conditionType: z.number().optional(),
  excludeConditionType: z.number().optional(),
  segmentType: z.number().optional(),
  voucherGenerationMode: z.number().optional(),
  membershipId: z.string().optional(),
});

export const GetVouchersResponseSchema = z.object({
  totalCount: z.number(),
  items: z.array(VoucherSchema),
});

export const MyVoucherSchema = z.object({
  id: z.string(),
  voucherId: z.string(),
  voucherSegmentCustomerId: z.string(),
  voucherType: z.number(),
  claimedDate: z.string(),
  usageCount: z.number(),
  voucherCode: z.string(),
  voucherTitle: z.string(),
  voucherDescription: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  usageLimit: z.number(),
});

export const ClaimVoucherSchema = z.object({
  voucherId: z.string(),
  voucherSegmentCustomerId: z.string(),
});

export const CalculateDiscountRequestSchema = z.object({
  userId: z.string(),
  orderType: z.string(),
  paymentMethod: z.number(),
  items: z.array(
    z.object({
      tenantProductVariantId: z.string(),
      amount: z.number(),
      sellPrice: z.number(),
      discountSellPrice: z.number(),
    }),
  ),
  voucherIds: z.array(z.string()).optional(),
  shipCost: z.number(),
});

export const CalculateDiscountResponseSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: z.string(),
  description: z.string(),
  type: z.number(),
  value: z.number(),
  isPercent: z.boolean(),
  maxDiscount: z.number(),
  currencyId: z.string(),
  validFrom: z.string(),
  validTo: z.string(),
  status: z.number(),
  totalPublish: z.number(),
  latestPublish: z.string(),
  discountAmount: z.number(),
});