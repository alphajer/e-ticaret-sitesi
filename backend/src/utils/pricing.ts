import { DiscountType } from '@prisma/client';

export type PricingInput = {
  basePrice: number;
  variantPriceOverride?: number | null;
  discount?: {
    type: DiscountType;
    value: number;
  } | null;
};

export function getEffectivePrice(input: PricingInput): number {
  const raw = input.variantPriceOverride ?? input.basePrice;
  if (!input.discount) return raw;

  if (input.discount.type === 'PERCENT') {
    return Math.max(0, Number((raw * (1 - input.discount.value / 100)).toFixed(2)));
  }

  return Math.max(0, Number((raw - input.discount.value).toFixed(2)));
}
