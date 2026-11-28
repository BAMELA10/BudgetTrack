import { createZodDto } from 'nestjs-zod';
import {
  dateFilterSchema,
  numberFilterSchema,
  stringFilterSchema,
} from '../typeFilterSchema';
import { z } from 'zod';

export const transactionFilterSchema = z.object({
  user: stringFilterSchema,
  category: stringFilterSchema,
  amount: numberFilterSchema,
  createdAt: dateFilterSchema,
  type: z.object({
    equals: z.enum(['IN', 'OUT']).optional(),
    not: z.enum(['IN', 'OUT']).optional(),
  }),
});

export class TransactionsFilterDto extends createZodDto(
  transactionFilterSchema,
) {}
