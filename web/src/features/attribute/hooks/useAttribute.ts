import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { attributeServices } from '../services/attributeService';
import { GetAttributeGroupsRequest, GetAttributeGroupsResponse } from '../types';

export const attributeHooks = {
  useGetAttributeGroups: (
    params: GetAttributeGroupsRequest,
    options?: UseQueryOptions<
      AxiosResponse<GetAttributeGroupsResponse>,
      Error,
      AxiosResponse<GetAttributeGroupsResponse>
    >,
  ) => {
    const query = useQuery({
      queryKey: ['attribute-groups', params],
      queryFn: () => attributeServices.getAttributeGroups(params),
      ...options,
    });
    return { ...query };
  },
};
