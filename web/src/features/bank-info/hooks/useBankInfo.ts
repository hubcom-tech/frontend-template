import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { bankInfoServices } from '../services/bankInfoServices';
import { BankInfo } from '../types';

export const bankInfoHooks = {
  useGetBankInfo: (
    options?: UseQueryOptions<
      AxiosResponse<BankInfo>,
      Error,
      AxiosResponse<BankInfo>
    >,
  ) => {
    const query = useQuery({
      queryKey: ['bank-info'],
      queryFn: () => bankInfoServices.getBankInfo(),
      ...options,
    });
    return { ...query };
  },

  useGetAutoCheckoutBankInfo: (
    options?: UseQueryOptions<
      AxiosResponse<BankInfo>,
      Error,
      AxiosResponse<BankInfo>
    >,
  ) => {
    const query = useQuery({
      queryKey: ['auto-checkout-bank-info'],
      queryFn: () => bankInfoServices.getAutoCheckoutBankInfo(),
      ...options,
    });
    return { ...query };
  },
};
