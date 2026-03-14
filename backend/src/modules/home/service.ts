import { prisma } from '../../config/prisma';
import { getBestSellers30d } from '../products/service';

export async function getHome() {
  const sections = await prisma.homeSection.findMany({
    where: { status: 'ACTIVE' },
    include: { items: { where: { status: 'ACTIVE' }, orderBy: { displayOrder: 'asc' } } },
    orderBy: { displayOrder: 'asc' },
  });

  const bestSellers = await getBestSellers30d(10);

  return { sections, bestSellers };
}
