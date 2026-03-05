import axiosService from '@/lib/axios';
import { CheckLowStockVariant, CheckLowStockVariantResponse } from '../types';
import { AxiosResponse } from 'axios';
import { NEXT_PUBLIC_TENANT_ID } from '@/lib/env';

const API_URL = '/v1/TenantProduct';

export const wareHouseServices = {
  checkLowStockVariant: async (params: CheckLowStockVariant): Promise<AxiosResponse<CheckLowStockVariantResponse>> => {
    try {
      const response = await axiosService.post(
        `${API_URL}/${NEXT_PUBLIC_TENANT_ID}/${params.variantCustomId}/check-low-stock-variant`,
      );
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};
