import { prisma } from '../../config/prisma';

export async function getReviews(productId?: string) {
  return prisma.review.findMany({
    where: {
      status: 'PUBLISHED',
      ...(productId ? { productId } : {}),
    },
    include: { media: true },
    orderBy: { createdAt: 'desc' },
    take: 50,
  });
}
