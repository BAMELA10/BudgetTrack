import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { userSchema } from '../user';
import { categorySchema } from '../category';

export const budgetSchema = z.object({
  id: z.string(),
  userId: z.string(),
  user: userSchema,
  category: categorySchema,
  limit_amount: z.float32(),
  period_type: z.enum(['day', 'week', 'month', 'year']),
  period: z.coerce.date(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export class BudgetDto extends createZodDto(budgetSchema) {}
