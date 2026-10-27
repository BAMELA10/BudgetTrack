import { createZodDto } from 'nestjs-zod';
import {
  dateFilterSchema,
  numberFilterSchema,
  stringFilterSchema,
} from '../typeFilterSchema';
import { z } from 'zod';

export const budgetFilterSchema = z.object({
  user: stringFilterSchema,
  category: stringFilterSchema,
  limit_amount: numberFilterSchema,
  period_type: z.object({
    equals: z.enum(['day', 'week', 'month', 'year']).optional(),
    not: z.enum(['day', 'week', 'month', 'year']).optional(),
  }),
  period: dateFilterSchema,
  createdAt: dateFilterSchema,
});

export class BudgetFilterDto extends createZodDto(budgetFilterSchema) {}
