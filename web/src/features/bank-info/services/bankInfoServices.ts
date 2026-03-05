import axiosService from '@/lib/axios';
import { AxiosResponse } from 'axios';
import { NEXT_PUBLIC_TENANT_ID } from '@/lib/env';
import { BankInfo } from '../types';

const API_URL = '/v1/TenantConfigBankInfo';

export const bankInfoServices = {
  getBankInfo: async (): Promise<AxiosResponse<BankInfo>> => {
    try {
      const response = await axiosService.get(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}/bank-info`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  getAutoCheckoutBankInfo: async (): Promise<AxiosResponse<BankInfo>> => {
    try {
      const response = await axiosService.get(`${API_URL}/${NEXT_PUBLIC_TENANT_ID}/auto-checkout-bank-info`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};
