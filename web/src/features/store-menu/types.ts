import z from 'zod';
import { StoreMenuSchema, ChildSchema, SiblingSchema, ParentSchema, GetStoreMenusRequestSchema, GetStoreMenuContentSchema } from './schemas';

export type StoreMenu = z.infer<typeof StoreMenuSchema>;
export type Child = z.infer<typeof ChildSchema>;
export type Sibling = z.infer<typeof SiblingSchema>;
export type Parent = z.infer<typeof ParentSchema>;
export type GetStoreMenusRequest = z.infer<typeof GetStoreMenusRequestSchema>;
export type GetStoreMenuContent = z.infer<typeof GetStoreMenuContentSchema>;