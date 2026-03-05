import { z } from 'zod';

export const CustomerSchema = z.object({
  id: z.string(),
  totalSpend: z.number(),
  recentSpend: z.string(),
  birthDay: z.string(),
  gender: z.number(),
  tenantMembershipId: z.string(),
  tenantMembershipTitle: z.string(),
  tenantMembershipLevel: z.number(),
});

export const ShippingAddressSchema = z.object({
  recipientAddress: z.string().optional(),
  recipientDistrictId: z.union([z.string(), z.null()]).default(null).optional(),
  recipientDistrictName: z.string().optional().nullable(),
  recipientProvinceId: z.union([z.string(), z.null()]).default(null).optional(),
  recipientProvinceName: z.string().optional().nullable(),
  recipientWardId: z.union([z.string(), z.null()]).default(null).optional(),
  recipientWardName: z.string().optional().nullable(),
});

export const CustomerAddressSchema = z.object({
  id: z.string(),
  isPrimary: z.boolean(),
  receiverName: z.string().optional(),
  receiverPhone: z.string().optional(),
  receiverAddress: z.string().optional(),
  oldReceiverAddress: z.string().optional(),
  address: z.string().optional(),
  countryId: z.string().optional(),
  countryName: z.string().optional(),
  districtId: z.string().optional(),
  districtName: z.string().optional(),
  provinceId: z.string().optional(),
  provinceName: z.string().optional(),
  wardId: z.string().optional(),
  wardName: z.string().optional(),
});

export const GetCustomerAddressesResponseSchema = z.object({
  items: z.array(CustomerAddressSchema),
  totalCount: z.number(),
});

export const CreateCustomerAddressSchema = z.object({
  receiverName: z.string(),
  receiverPhone: z.string(),
  receiverAddress: z.string(),
  oldReceiverAddress: z.string(),
  isPrimary: z.boolean(),
  shippingAddress: ShippingAddressSchema.optional().default({}).nullable(),
  countryId: z.string().optional(),
  countryName: z.string().optional(),
  address: z.string().optional(),
  districtId: z.string().optional(),
  districtName: z.string().optional(),
  provinceId: z.string().optional(),
  provinceName: z.string().optional(),
  wardId: z.string().optional(),
  wardName: z.string().optional(),
});

export const UpdateCustomerAddressSchema = z.object({
  id: z.string(),
  receiverName: z.string(),
  receiverPhone: z.string(),
  receiverAddress: z.string(),
  oldReceiverAddress: z.string(),
  isPrimary: z.boolean(),
  shippingAddress: ShippingAddressSchema,
  districtId: z.string().optional(),
  districtName: z.string().optional(),
  provinceId: z.string().optional(),
  provinceName: z.string().optional(),
  wardId: z.string().optional(),
  wardName: z.string().optional(),
});
