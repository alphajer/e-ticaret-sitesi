import { z } from 'zod';

export const createOrderSchema = z.object({
  customerId: z.string().uuid().optional(),
  addressLine: z.string().optional(),
  district: z.string().optional(),
  city: z.string().optional(),
  items: z.array(z.object({
    productId: z.string().uuid(),
    variantId: z.string().uuid().optional(),
    quantity: z.number().int().positive(),
  })).min(1),
});
