import { prisma } from '../../config/prisma';

export async function getCategories() {
  return prisma.category.findMany({ where: { status: 'ACTIVE' }, orderBy: { displayOrder: 'asc' } });
}
