import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { accountBalanceServices } from '../services/accountBalanceService';
import {
  GetAccountBalancesResponse,
  GetAccountBalanceTransactionsRequest,
  GetAccountBalanceTransactionsResponse,
} from '../types';

export const accountBalanceHooks = {
  useGetAccountBalances: (
    options?: UseQueryOptions<
      AxiosResponse<GetAccountBalancesResponse>,
      Error,
      AxiosResponse<GetAccountBalancesResponse>
    >,
  ) => {
    const query = useQuery({
      queryKey: ['account-balances'],
      queryFn: () => accountBalanceServices.getAccountBalances(),
      ...options,
    });
    return { ...query };
  },

  useGetAccountBalanceTransactions: (
    params: GetAccountBalanceTransactionsRequest,
    options?: UseQueryOptions<
      AxiosResponse<GetAccountBalanceTransactionsResponse>,
      Error,
      AxiosResponse<GetAccountBalanceTransactionsResponse>
    >,
  ) => {
    const query = useQuery({
      queryKey: ['account-balance-transactions', params],
      queryFn: () => accountBalanceServices.getAccountBalanceTransactions(params),
      ...options,
    });
    return { ...query };
  },
};
