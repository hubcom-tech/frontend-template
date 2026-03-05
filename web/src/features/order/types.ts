import { z } from 'zod';
import { PostOrderSchema, GetOrderDetailResponseSchema, ShippingAddressSchema, PostOrderResponseSchema, GetOrdersRequestSchema, GetOrdersResponseSchema, CheckCouponRequestSchema, CheckCouponResponseSchema } from './schemas';

export type PostOrder = z.infer<typeof PostOrderSchema>;
export type PostOrderResponse = z.infer<typeof PostOrderResponseSchema>;
export type ShippingAddress = z.infer<typeof ShippingAddressSchema> | undefined;
export type OrderDetail = z.infer<typeof GetOrderDetailResponseSchema>;

export type GetOrdersRequest = z.infer<typeof GetOrdersRequestSchema>;
export type GetOrdersResponse = z.infer<typeof GetOrdersResponseSchema>;

export type CheckCouponRequest = z.infer<typeof CheckCouponRequestSchema>;
export type CheckCouponResponse = z.infer<typeof CheckCouponResponseSchema>;
