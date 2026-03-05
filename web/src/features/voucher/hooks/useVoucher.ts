import { useMutation, useQuery, UseMutationOptions, UseQueryOptions } from '@tanstack/react-query';
import {
  GetVouchersRequest,
  GetVouchersResponse,
  ClaimVoucher,
  CalculateDiscountRequest,
  CalculateDiscountResponse,
} from '../types';
import { voucherServices } from '../services/voucherService';
import { AxiosResponse } from 'axios';

export const voucherHooks = {
  useGetVouchers: (
    params: GetVouchersRequest,
    options?: UseQueryOptions<AxiosResponse<GetVouchersResponse>, Error, AxiosResponse<GetVouchersResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['vouchers', params],
      queryFn: () => voucherServices.getVouchers(params),
      ...options,
    });
    return { ...query };
  },

  useClaimVoucher: (options?: UseMutationOptions<AxiosResponse<string>, Error, ClaimVoucher>) => {
    const mutation = useMutation({
      mutationKey: ['claim-voucher'],
      mutationFn: (params: ClaimVoucher) => voucherServices.claimVoucher(params),
      ...options,
    });
    return { ...mutation };
  },

  useGetMyVouchers: (
    options?: UseQueryOptions<AxiosResponse<GetVouchersResponse>, Error, AxiosResponse<GetVouchersResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['my-vouchers'],
      queryFn: () => voucherServices.getMyVouchers(),
      ...options,
    });
    return { ...query };
  },

  useCalculateDiscount: (
    options?: UseMutationOptions<AxiosResponse<CalculateDiscountResponse>, Error, CalculateDiscountRequest>,
  ) => {
    const mutation = useMutation({
      mutationKey: ['calculate-discount'],
      mutationFn: (params: CalculateDiscountRequest) => voucherServices.calculateDiscount(params),
      ...options,
    });
    return { ...mutation };
  },
};
