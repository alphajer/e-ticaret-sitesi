import { prisma } from '../../config/prisma';
import { HttpError } from '../../utils/httpError';
import { getEffectivePrice } from '../../utils/pricing';

type OrderInput = {
  customerId?: string;
  addressLine?: string;
  district?: string;
  city?: string;
  items: Array<{ productId: string; variantId?: string; quantity: number }>;
};

export async function createOrder(input: OrderInput) {
  if (!input.items.length) throw new HttpError(400, 'Order items required');

  const prepared = await Promise.all(
    input.items.map(async (item) => {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
        include: {
          variants: item.variantId ? { where: { id: item.variantId }, take: 1 } : { where: { isDefault: true }, take: 1 },
          discounts: { where: { isActive: true }, orderBy: { priority: 'desc' }, take: 1 },
        },
      });

      if (!product) throw new HttpError(404, 'Product not found');

      const variant = product.variants[0] ?? null;
      const discount = product.discounts[0] ?? null;
      const unit = getEffectivePrice({
        basePrice: Number(product.basePrice),
        variantPriceOverride: variant?.priceOverride ? Number(variant.priceOverride) : null,
        discount: discount ? { type: discount.discountType, value: Number(discount.value) } : null,
      });

      return {
        productId: product.id,
        variantId: variant?.id,
        quantity: item.quantity,
        unitPrice: unit,
        lineTotal: Number((unit * item.quantity).toFixed(2)),
      };
    }),
  );

  const subtotal = prepared.reduce((acc, x) => acc + x.lineTotal, 0);
  const order = await prisma.order.create({
    data: {
      orderNumber: `KAGE-${Date.now()}`,
      customerId: input.customerId,
      status: 'PREPARING',
      subtotal,
      discountTotal: 0,
      shippingTotal: 0,
      grandTotal: subtotal,
      addressLine: input.addressLine,
      district: input.district,
      city: input.city,
      items: {
        create: prepared,
      },
    },
    include: { items: true },
  });

  return order;
}
