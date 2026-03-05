import axiosService from '@/lib/axios';
import { AxiosResponse } from 'axios';
import { NEXT_PUBLIC_TENANT_ID } from '@/lib/env';
import { GetCurrenciesRequest, GetCurrenciesResponse, ConvertCurrencyRequest, ConvertCurrencyResponse } from '../types';

const API_URL = '/v1/Currency';

export const currencyServices = {
  getCurrencies: async (params: GetCurrenciesRequest): Promise<AxiosResponse<GetCurrenciesResponse>> => {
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

  convertCurrency: async (params: ConvertCurrencyRequest): Promise<AxiosResponse<ConvertCurrencyResponse>> => {
    try {
      const response = await axiosService.get('/v1/CurrencyPrice/ConvertCurrency', {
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
};
