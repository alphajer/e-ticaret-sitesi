import { z } from 'zod';

export const createDiscountSchema = z.object({
  code: z.string().optional(),
  title: z.string().min(2),
  scopeType: z.enum(['PRODUCT', 'COLLECTION', 'GLOBAL']),
  productId: z.string().uuid().optional(),
  collectionId: z.string().uuid().optional(),
  discountType: z.enum(['PERCENT', 'FIXED']),
  value: z.number().positive(),
  priority: z.number().int().optional(),
});
