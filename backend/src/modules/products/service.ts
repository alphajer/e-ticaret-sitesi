import { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma';
import { HttpError } from '../../utils/httpError';
import { getEffectivePrice } from '../../utils/pricing';

export async function getProducts(query: Record<string, unknown>) {
  const where: Prisma.ProductWhereInput = { status: 'ACTIVE' };
  if (typeof query.category === 'string') {
    where.categories = { some: { category: { slug: query.category } } };
  }

  const products = await prisma.product.findMany({
    where,
    include: {
      media: { orderBy: { displayOrder: 'asc' }, take: 2 },
      variants: { where: { status: 'ACTIVE' }, orderBy: { isDefault: 'desc' }, take: 1 },
      discounts: { where: { isActive: true }, orderBy: { priority: 'desc' }, take: 1 },
    },
    orderBy: { createdAt: 'desc' },
  });

  return products.map((p) => {
    const variant = p.variants[0];
    const discount = p.discounts[0];
    const effectivePrice = getEffectivePrice({
      basePrice: Number(p.basePrice),
      variantPriceOverride: variant?.priceOverride ? Number(variant.priceOverride) : null,
      discount: discount ? { type: discount.discountType, value: Number(discount.value) } : null,
    });

    return { ...p, effectivePrice };
  });
}

export async function getProductBySlug(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      media: { orderBy: { displayOrder: 'asc' } },
      variants: { where: { status: 'ACTIVE' }, orderBy: { isDefault: 'desc' } },
      categories: { include: { category: true } },
      reviews: { where: { status: 'PUBLISHED' }, include: { media: true }, orderBy: { createdAt: 'desc' } },
    },
  });

  if (!product) throw new HttpError(404, 'Product not found');
  return product;
}

type CreateProductInput = {
  slug: string;
  title: string;
  basePrice: number;
  currencyCode?: string;
  shortDescription?: string;
  description?: string;
};

export async function createProduct(input: CreateProductInput) {
  return prisma.product.create({
    data: {
      slug: input.slug,
      title: input.title,
      basePrice: input.basePrice,
      currencyCode: input.currencyCode ?? 'TRY',
      shortDescription: input.shortDescription,
      description: input.description,
      status: 'ACTIVE',
    },
  });
}

export async function getBestSellers30d(limit = 10) {
  const rows = await prisma.orderItem.groupBy({
    by: ['productId'],
    _sum: { quantity: true, lineTotal: true },
    orderBy: { _sum: { quantity: 'desc' } },
    take: limit,
    where: {
      order: {
        status: { in: ['PREPARING', 'SHIPPED', 'DELIVERED'] },
        createdAt: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
      },
    },
  });

  return rows;
}
