import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { frontOfficeSettingServices } from '../services/frontOfficeSettingService';
import { FrontOffice } from '../types';

export const frontOfficeSettingHooks = {
  useGetFrontOffice: (options?: UseQueryOptions<AxiosResponse<FrontOffice>, Error, AxiosResponse<FrontOffice>>) => {
    const query = useQuery({
      queryKey: ['front-office-setting'],
      queryFn: () => frontOfficeSettingServices.getFrontOffice(),
      ...options,
    });
    return { ...query };
  },
};
