import { z } from 'zod';

export const createCollectionSchema = z.object({
  slug: z.string().min(2),
  title: z.string().min(2),
  subtitle: z.string().optional(),
  description: z.string().optional(),
});
