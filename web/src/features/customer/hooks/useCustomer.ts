import { UseMutationOptions, UseQueryOptions, useMutation, useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { customerServices } from '../services/customerService';
import { CreateCustomerAddress, Customer, CustomerAddress, UpdateCustomerAddress } from '../types';
import { BaseRequest } from '@/shared/common.types';

export const customerHooks = {
  useGetCustomer: (options?: UseQueryOptions<AxiosResponse<Customer>, Error, AxiosResponse<Customer>>) => {
    const query = useQuery({
      queryKey: ['customer'],
      queryFn: () => customerServices.getCustomer(),
      ...options,
    });
    return { ...query };
  },

  useGetCustomerAddresses: (
    params: BaseRequest,
    options?: UseQueryOptions<AxiosResponse<CustomerAddress[]>, Error, AxiosResponse<CustomerAddress[]>>,
  ) => {
    const query = useQuery({
      queryKey: ['customer-addresses', params],
      queryFn: () => customerServices.getCustomerAddresses(params),
      ...options,
    });
    return { ...query };
  },

  useCreateCustomerAddress: (
    options?: UseMutationOptions<AxiosResponse<CustomerAddress>, Error, CreateCustomerAddress>,
  ) => {
    const mutation = useMutation({
      mutationKey: ['create-customer-address'],
      mutationFn: (data: CreateCustomerAddress) => customerServices.createCustomerAddress(data),
      ...options,
    });
    return { ...mutation };
  },

  useUpdateCustomerAddress: (options?: UseMutationOptions<AxiosResponse<boolean>, Error, UpdateCustomerAddress>) => {
    const mutation = useMutation({
      mutationKey: ['update-customer-address'],
      mutationFn: (data: UpdateCustomerAddress) => customerServices.updateCustomerAddress(data),
      ...options,
    });
    return { ...mutation };
  },

  useDeleteCustomerAddress: (options?: UseMutationOptions<AxiosResponse<boolean>, Error, string>) => {
    const mutation = useMutation({
      mutationKey: ['delete-customer-address'],
      mutationFn: (id: string) => customerServices.deleteCustomerAddress(id),
      ...options,
    });
    return { ...mutation };
  },
};
