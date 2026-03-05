import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { GetMembershipRequest, GetMembershipResponse } from '../types';
import { membershipServices } from '../services/membershipService';

export const membershipHooks = {
  useGetMembership: (
    params: GetMembershipRequest,
    options?: UseQueryOptions<AxiosResponse<GetMembershipResponse>, Error, AxiosResponse<GetMembershipResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['membership', params],
      queryFn: () => membershipServices.getMembership(params),
      ...options,
    });
    return { ...query };
  },
};
