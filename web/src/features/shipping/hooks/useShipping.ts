import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { shippingServices } from '../services/shippingService';
import { EstimateCostRequest, CostResponse } from '../types';

export const shippingHooks = {
  useEstimateCost: (options?: UseMutationOptions<AxiosResponse<CostResponse>, Error, EstimateCostRequest>) => {
    const mutation = useMutation({
      mutationKey: ['estimate-shipping-cost'],
      mutationFn: (params: EstimateCostRequest) => shippingServices.estimateCost(params),
      ...options,
    });
    return { ...mutation };
  },
};
