import { baseRequestSchema } from '@/shared/common.schemas';
import { z } from 'zod';

export const RewardStatusEnum = z.enum(['Pending', 'CanReceive', 'Received', 'Expired']);
export const RewardSource = z.enum(['OrderSuccess', 'NewUserReward', 'ReferAFriend', 'FirstDownApp']);

export const RewardSchema = z.object({
  id: z.string(),
  tenantCustomerId: z.string(),
  rewardValue: z.number(),
  issuedCurrencyId: z.string(),
  rewardStatus: RewardStatusEnum,
  rewardSource: RewardSource,
  rewardSourceId: z.string(),
  note: z.string(),
  receivedDate: z.string(),
  expiredDate: z.string(),
});

export const GetRewardsRequestSchema = baseRequestSchema.extend({
  rewardStatuses: z.array(RewardStatusEnum).optional(),
});

export const GetRewardsResponseSchema = z.object({
  totalCount: z.number(),
  items: z.array(RewardSchema),
});
