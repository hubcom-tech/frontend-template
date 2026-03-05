import { z } from 'zod';
import {
  CustomerSchema,
  CustomerAddressSchema,
  GetCustomerAddressesResponseSchema,
  CreateCustomerAddressSchema,
  UpdateCustomerAddressSchema,
} from './schemas';

export type Customer = z.infer<typeof CustomerSchema>;
export type CustomerAddress = z.infer<typeof CustomerAddressSchema>;
export type GetCustomerAddressesResponse = z.infer<typeof GetCustomerAddressesResponseSchema>;
export type CreateCustomerAddress = z.infer<typeof CreateCustomerAddressSchema>;
export type UpdateCustomerAddress = z.infer<typeof UpdateCustomerAddressSchema>;
