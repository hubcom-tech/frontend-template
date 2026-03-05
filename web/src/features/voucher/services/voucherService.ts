import axiosService from '@/lib/axios';
import { NEXT_PUBLIC_TENANT_ID } from '@/lib/env';
import { CalculateDiscountRequest, CalculateDiscountResponse, ClaimVoucher, GetVouchersRequest } from '../types';
import { AxiosResponse } from 'axios';
import { GetVouchersResponse } from '../types';

const API_URL = '/v1/Voucher';

export const voucherServices = {
  getVouchers: async (params: GetVouchersRequest): Promise<AxiosResponse<GetVouchersResponse>> => {
    try {
      const response = await axiosService.get(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}`, {
        params,
      });
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  getMyVouchers: async (): Promise<AxiosResponse<GetVouchersResponse>> => {
    try {
      const response = await axiosService.get(`${API_URL}/MyVoucher`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  calculateDiscount: async (params: CalculateDiscountRequest): Promise<AxiosResponse<CalculateDiscountResponse>> => {
    try {
      const response = await axiosService.post(`${API_URL}/CalculateDiscount`, params);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  claimVoucher: async (params: ClaimVoucher): Promise<AxiosResponse<string>> => {
    try {
      const response = await axiosService.post(`${API_URL}/ClaimVoucher`, params);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};
