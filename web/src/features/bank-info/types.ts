import z from 'zod';
import { BankInfoSchema } from './schemas';

export type BankInfo = z.infer<typeof BankInfoSchema>;
