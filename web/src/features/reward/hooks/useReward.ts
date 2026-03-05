import { useMutation, UseMutationOptions, useQuery, UseQueryOptions } from '@tanstack/react-query';
import { GetRewardsRequest, GetRewardsResponse } from '../types';
import { rewardServices } from '../services/rewardService';
import { AxiosResponse } from 'axios';

export const rewardHooks = {
  useGetRewards: (
    params: GetRewardsRequest,
    options?: UseQueryOptions<AxiosResponse<GetRewardsResponse>, Error, AxiosResponse<GetRewardsResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['rewards', params],
      queryFn: () => rewardServices.getRewards(params),
      ...options,
    });
    return { ...query };
  },

  useClaimReward: (id: string, options?: UseMutationOptions<AxiosResponse<boolean>, Error, void>) => {
    const mutation = useMutation({
      mutationKey: ['claim-reward', id],
      mutationFn: () => rewardServices.claimReward(id),
      ...options,
    });
    return { ...mutation };
  },
};
