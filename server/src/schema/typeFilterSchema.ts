import { z } from 'zod';

export const stringFilterSchema = z.object({
  equals: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.string().optional(),
});
export const numberFilterSchema = z.object({
  equals: z.coerce.number().optional(),
  lt: z.coerce.number().optional(),
  lte: z.coerce.number().optional(),
  gt: z.coerce.number().optional(),
  gte: z.coerce.number().optional(),
  not: z.coerce.number().optional(),
});
export const dateFilterSchema = z.object({
  equals: z.coerce.date().optional(),
  lt: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.coerce.date().optional(),
});

export const enumFilterSchema = z.object({
  equals: z.string().optional(),
  not: z.string().optional(),
});
