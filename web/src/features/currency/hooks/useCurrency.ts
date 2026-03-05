import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { GetCurrenciesRequest, GetCurrenciesResponse, ConvertCurrencyRequest, ConvertCurrencyResponse } from '../types';
import { currencyServices } from '../services/currencyService';

export const currencyHooks = {
  useGetCurrencies: (
    params: GetCurrenciesRequest,
    options?: UseQueryOptions<AxiosResponse<GetCurrenciesResponse>, Error, AxiosResponse<GetCurrenciesResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['currencies', params],
      queryFn: () => currencyServices.getCurrencies(params),
      ...options,
    });
    return { ...query };
  },

  useConvertCurrency: (
    params: ConvertCurrencyRequest,
    options?: UseQueryOptions<AxiosResponse<ConvertCurrencyResponse>, Error, AxiosResponse<ConvertCurrencyResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['convert-currency', params],
      queryFn: () => currencyServices.convertCurrency(params),
      ...options,
    });
    return { ...query };
  },
};
