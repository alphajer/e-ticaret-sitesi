import { z } from 'zod';

export const createProductSchema = z.object({
  slug: z.string().min(2),
  title: z.string().min(2),
  basePrice: z.number().positive(),
  currencyCode: z.string().length(3).optional(),
  shortDescription: z.string().optional(),
  description: z.string().optional(),
});
