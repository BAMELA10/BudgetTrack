import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const createBudgetSchema = z.object({
  userId: z.string(),
  categoryId: z.string(),
  limit_amount: z.float32(),
  period: z.coerce.date(),
  period_type: z.enum(['day', 'week', 'month', 'year']),
});

export class CreateBudgetDto extends createZodDto(createBudgetSchema) {}
export class UpdateBudgetDto extends createZodDto(
  createBudgetSchema.partial(),
) {}
