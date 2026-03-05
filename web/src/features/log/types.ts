import z from 'zod';
import { LogSchema, GetLogsRequestSchema, GetLogsResponseSchema } from './schemas';

export type Log = z.infer<typeof LogSchema>;

export type GetLogsRequest = z.infer<typeof GetLogsRequestSchema>;

export type GetLogsResponse = z.infer<typeof GetLogsResponseSchema>;
