import axiosService from '@/lib/axios';
import { AxiosResponse } from 'axios';
import {
  GetAccountBalancesResponse,
  GetAccountBalanceTransactionsRequest,
  GetAccountBalanceTransactionsResponse,
} from '../types';

const API_URL = '/v1/AccountBalance';

export const accountBalanceServices = {
  getAccountBalances: async (): Promise<AxiosResponse<GetAccountBalancesResponse>> => {
    try {
      const response = await axiosService.get(API_URL);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  getAccountBalanceTransactions: async (
    params: GetAccountBalanceTransactionsRequest,
  ): Promise<AxiosResponse<GetAccountBalanceTransactionsResponse>> => {
    try {
      const response = await axiosService.get(`${API_URL}/transaction`, {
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
