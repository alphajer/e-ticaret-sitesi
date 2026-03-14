import { prisma } from '../../config/prisma';
import { HttpError } from '../../utils/httpError';

export async function getCollections() {
  return prisma.collection.findMany({
    where: { status: 'ACTIVE' },
    include: {
      media: { orderBy: { displayOrder: 'asc' }, take: 1 },
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getCollectionBySlug(slug: string) {
  const data = await prisma.collection.findUnique({
    where: { slug },
    include: {
      media: { orderBy: { displayOrder: 'asc' } },
      products: {
        orderBy: { displayOrder: 'asc' },
        include: { product: { include: { media: true, variants: true } } },
      },
    },
  });

  if (!data) throw new HttpError(404, 'Collection not found');
  return data;
}

type CreateCollectionInput = {
  slug: string;
  title: string;
  subtitle?: string;
  description?: string;
};

export async function createCollection(input: CreateCollectionInput) {
  return prisma.collection.create({
    data: {
      slug: input.slug,
      title: input.title,
      subtitle: input.subtitle,
      description: input.description,
      status: 'ACTIVE',
    },
  });
}
