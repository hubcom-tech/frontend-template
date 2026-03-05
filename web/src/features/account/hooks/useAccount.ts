import { UseMutationOptions, UseQueryOptions, useMutation, useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { accountServices } from '../services/accountService';
import { Account, UpdateAccount, User } from '../types';

export const accountHooks = {
  useGetAccount: (options?: UseQueryOptions<AxiosResponse<Account>, Error, AxiosResponse<Account>>) => {
    const query = useQuery({
      queryKey: ['account'],
      queryFn: () => accountServices.getAccount(),
      ...options,
    });
    return { ...query };
  },

  useUpdateAccount: (options?: UseMutationOptions<AxiosResponse<boolean>, Error, UpdateAccount>) => {
    const mutation = useMutation({
      mutationKey: ['update-account'],
      mutationFn: (params: UpdateAccount) => accountServices.updateAccount(params),
      ...options,
    });
    return { ...mutation };
  },

  useGetUserByCustomId: (
    customId: string,
    options?: UseQueryOptions<AxiosResponse<User>, Error, AxiosResponse<User>>,
  ) => {
    const query = useQuery({
      queryKey: ['user', customId],
      queryFn: () => accountServices.getUserByCustomId(customId),
      ...options,
    });
    return { ...query };
  },
};
