import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const category = await prisma.category.upsert({
    where: { slug: 'tshirt' },
    update: {},
    create: { slug: 'tshirt', name: 'T-Shirt', status: 'ACTIVE' },
  });

  const collection = await prisma.collection.upsert({
    where: { slug: 'signature' },
    update: {},
    create: { slug: 'signature', title: 'Signature', status: 'ACTIVE' },
  });

  const product = await prisma.product.upsert({
    where: { slug: 'signature-tshirt-black' },
    update: {},
    create: {
      slug: 'signature-tshirt-black',
      title: 'Signature T-Shirt Black',
      status: 'ACTIVE',
      basePrice: 1299.0,
      currencyCode: 'TRY',
    },
  });

  await prisma.productCategory.upsert({
    where: { productId_categoryId: { productId: product.id, categoryId: category.id } },
    update: {},
    create: { productId: product.id, categoryId: category.id, isPrimary: true },
  });

  await prisma.collectionProduct.upsert({
    where: { collectionId_productId: { collectionId: collection.id, productId: product.id } },
    update: {},
    create: { collectionId: collection.id, productId: product.id, isFeatured: true, featuredOrder: 1 },
  });

  await prisma.productVariant.upsert({
    where: { sku: 'SIG-TS-BLK-M' },
    update: {},
    create: {
      productId: product.id,
      sku: 'SIG-TS-BLK-M',
      size: 'M',
      color: 'Black',
      stock: 30,
      priceOverride: 1249.0,
      status: 'ACTIVE',
      isDefault: true,
    },
  });

  await prisma.homeSection.upsert({
    where: { sectionKey: 'home-hero' },
    update: {},
    create: {
      sectionKey: 'home-hero',
      sectionType: 'HERO_SLIDER',
      title: 'KAGE ATELIER',
      status: 'ACTIVE',
      configJson: { autoplay: true },
    },
  });
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  });
