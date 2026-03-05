import { z } from 'zod';
import { RewardSchema, GetRewardsRequestSchema, GetRewardsResponseSchema } from './schemas';

export type Reward = z.infer<typeof RewardSchema>;
export type GetRewardsRequest = z.infer<typeof GetRewardsRequestSchema>;
export type GetRewardsResponse = z.infer<typeof GetRewardsResponseSchema>;
