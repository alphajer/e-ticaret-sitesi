import { prisma } from '../../config/prisma';

type CreateDiscountInput = {
  code?: string;
  title: string;
  scopeType: 'PRODUCT' | 'COLLECTION' | 'GLOBAL';
  productId?: string;
  collectionId?: string;
  discountType: 'PERCENT' | 'FIXED';
  value: number;
  priority?: number;
};

export async function createDiscount(input: CreateDiscountInput) {
  return prisma.discount.create({
    data: {
      code: input.code,
      title: input.title,
      scopeType: input.scopeType,
      productId: input.productId,
      collectionId: input.collectionId,
      discountType: input.discountType,
      value: input.value,
      priority: input.priority ?? 0,
      isActive: true,
    },
  });
}
