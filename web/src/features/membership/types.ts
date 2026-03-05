import z from 'zod';
import { MembershipSchema, GetMembershipRequestSchema, GetMembershipResponseSchema } from './schemas';

export type Membership = z.infer<typeof MembershipSchema>;
export type GetMembershipRequest = z.infer<typeof GetMembershipRequestSchema>;
export type GetMembershipResponse = z.infer<typeof GetMembershipResponseSchema>;
