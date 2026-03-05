import { z } from 'zod';
import { EstimateCostSchema, CostSchema, DEFAULT_COST } from './schemas';

export type EstimateCostRequest = z.infer<typeof EstimateCostSchema>;
export type CostResponse = z.infer<typeof CostSchema>;

export { DEFAULT_COST };
