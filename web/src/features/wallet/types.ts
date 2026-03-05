import z from 'zod';
import { GetHistoriesRequestSchema, GetHistoriesResponseSchema, HistorySchema } from './schemas';

export type History = z.infer<typeof HistorySchema>;
export type GetHistoriesRequest = z.infer<typeof GetHistoriesRequestSchema>;
export type GetHistoriesResponse = z.infer<typeof GetHistoriesResponseSchema>;
