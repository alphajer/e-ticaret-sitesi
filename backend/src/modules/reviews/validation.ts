import { z } from 'zod';

export const reviewsQuerySchema = z.object({
  productId: z.string().uuid().optional(),
});
