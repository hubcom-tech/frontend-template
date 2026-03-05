import z from 'zod';
import {
  GetVouchersRequestSchema,
  GetVouchersResponseSchema,
  MyVoucherSchema,
  VoucherSchema,
  CalculateDiscountRequestSchema,
  CalculateDiscountResponseSchema,
  ClaimVoucherSchema,
} from './schemas';

export type Voucher = z.infer<typeof VoucherSchema>;
export type GetVouchersRequest = z.infer<typeof GetVouchersRequestSchema>;
export type GetVouchersResponse = z.infer<typeof GetVouchersResponseSchema>;
export type MyVoucher = z.infer<typeof MyVoucherSchema>;
export type CalculateDiscountRequest = z.infer<typeof CalculateDiscountRequestSchema>;
export type CalculateDiscountResponse = z.infer<typeof CalculateDiscountResponseSchema>;
export type ClaimVoucher = z.infer<typeof ClaimVoucherSchema>;
