import { NEXT_PUBLIC_COUNTRY_ID, NEXT_PUBLIC_COUNTRY_NAME, NEXT_PUBLIC_DEPARTMENT_ID } from '@/lib/env';
import { baseRequestSchema } from '@/shared/common.schemas';

import z from 'zod';

export const ItemSchema = z.object({
  id: z.string(),
  variantId: z.string(),
  title: z.string(),
  itemUrl: z.string(),
  imageUrl: z.string(),
  amount: z.number(),
  price: z.number(),
  customerNote: z.string(),
});

export const OrderSchema = z.object({
  id: z.string(),
  createdDate: z.string(),
  finalCharge: z.number(),
  shippingCharge: z.number(),
  itemsCharge: z.number(),
  discountCost: z.number(),
  retailOrderNumber: z.string(),
  status: z.number(),
  childStatus: z.number(),
  buyerName: z.string(),
  buyerPhone: z.string(),
  buyerNote: z.string(),
  recipientAddress: z.string(),
  items: z.array(ItemSchema),
});

export const GetOrdersRequestSchema = baseRequestSchema.extend({
  DepartmentId: z.string().optional(),
  ChildStatus: z.number().optional(),
  CreatedFromDate: z.string().optional(),
  CreatedToDate: z.string().optional(),
});

export const GetOrdersResponseSchema = z.object({
  items: z.array(OrderSchema),
  totalCount: z.number(),
});

export const CheckCouponRequestSchema = z.object({
  shippingCharge: z.number(),
  itemsCharge: z.number(),
  tenantCustomerCouponIds: z.array(z.string()),
});

export const CheckCouponResponseSchema = z.object({
  tenantCustomerId: z.string(),
  shippingCharge: z.number(),
  itemsCharge: z.number(),
  discountShippingCharge: z.number(),
  discountItemsCharge: z.number(),
  items: z.array(
    z.object({
      tenantCustomerCouponId: z.string(),
      claimAmount: z.number(),
    }),
  ),
});

export const ShippingAddressSchema = z.object({
  recipientAddress: z.string().optional(),
  recipientDistrictId: z.union([z.string(), z.null()]).default(null).optional(), // Allow null or string
  recipientDistrictName: z.string().optional().nullable(),
  recipientProvinceId: z.union([z.string(), z.null()]).default(null).optional(), // Allow null or string
  recipientProvinceName: z.string().optional().nullable(),
  recipientWardId: z.union([z.string(), z.null()]).default(null).optional(), // Allow null or string
  recipientWardName: z.string().optional().nullable(),
});

export const CustomerAddressSchema = z.object({
  id: z.string(),
  isPrimary: z.boolean(),
  address: z.string(),
  countryId: z.string(),
  countryName: z.string(),
  districtId: z.string(),
  districtName: z.string(),
  provinceId: z.string(),
  provinceName: z.string(),
  wardId: z.string(),
  wardName: z.string(),
});

export const PostOrderSchema = z.object({
  orderTypeId: z.string(),
  departmentId: z.string().default(NEXT_PUBLIC_DEPARTMENT_ID),
  buyerName: z.string().min(1, 'Required'),
  buyerPhone: z.string().regex(/^\+?[0-9]{10,15}$/, 'Invalid phone number'),
  buyerNote: z.string().optional(),
  recipientAddress: z.string().min(1, 'Required'),
  recipientCountryId: z.string().default(NEXT_PUBLIC_COUNTRY_ID),
  recipientCountryName: z.string().default(NEXT_PUBLIC_COUNTRY_NAME),
  recipientDistrictId: z.union([z.string(), z.null()]).default(null).optional(), // Allow null or string
  recipientDistrictName: z.string().optional().nullable(),
  recipientProvinceId: z.union([z.string(), z.null()]).default(null).optional(), // Allow null or string
  recipientProvinceName: z.string().optional().nullable(),
  recipientWardId: z.union([z.string(), z.null()]).default(null).optional(), // Allow null or string
  recipientWardName: z.string().optional().nullable(),
  items: z.array(
    z.object({
      tenantProductVariantId: z.string(),
      amount: z.number(),
      title: z.string().optional(),
      imageUrl: z.string().optional(),
      sellPrice: z.number().optional(),
      customerNote: z.string().optional(),
      itemUrl: z.string().optional(),
    }),
  ),
  tenantCustomerCouponIds: z.array(z.string()).optional(),
});

export const PostOrderResponseSchema = z.object({
  retailOrderId: z.string(),
  retailOrderNumber: z.string(),
});

export const GetOrderDetailResponseSchema = OrderSchema.extend({
  totalPaid: z.number(),
  redeemedAmount: z.number(),
  pointsPaid: z.number(),
  pointSymbol: z.string(),
});
