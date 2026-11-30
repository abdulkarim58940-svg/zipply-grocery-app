import type { CartItem, Coupon, Product } from '../types';

export const FREE_DELIVERY_THRESHOLD = 199;
export const BASE_DELIVERY_FEE = 25;
export const HANDLING_FEE = 4;

export interface ResolvedCartLine {
  product: Product;
  variantId: string;
  unit: string;
  price: number;
  mrp: number;
  quantity: number;
  lineTotal: number;
  lineMrpTotal: number;
}

export interface BillSummary {
  lines: ResolvedCartLine[];
  itemCount: number;
  subtotal: number;
  mrpTotal: number;
  itemDiscount: number;
  couponDiscount: number;
  deliveryFee: number;
  handlingFee: number;
  tip: number;
  grandTotal: number;
  totalSavings: number;
  freeDeliveryShortfall: number;
}

export function resolveProductVariant(product: Product, variantId: string) {
  if (product.variants && product.variants.length > 0) {
    const match = product.variants.find((v) => v.id === variantId);
    if (match) return match;
    return product.variants[0];
  }
  return {
    id: 'default',
    label: product.unit,
    price: product.price,
    mrp: product.mrp,
    inStock: product.inStock,
  };
}

export function evaluateCoupon(
  coupon: Coupon | null | undefined,
  subtotal: number,
  baseDeliveryFee: number
): { valid: boolean; discount: number; waivesDelivery: boolean; reason?: string } {
  if (!coupon) {
    return { valid: false, discount: 0, waivesDelivery: false };
  }
  if (subtotal < coupon.minOrder) {
    return {
      valid: false,
      discount: 0,
      waivesDelivery: false,
      reason: `Add ₹${coupon.minOrder - subtotal} more to apply ${coupon.code}`,
    };
  }
  if (coupon.discountType === 'free_delivery') {
    return {
      valid: true,
      discount: 0,
      waivesDelivery: baseDeliveryFee > 0,
    };
  }
  if (coupon.discountType === 'flat') {
    return {
      valid: true,
      discount: Math.min(coupon.value, subtotal),
      waivesDelivery: false,
    };
  }
  const rawPercent = Math.round((subtotal * coupon.value) / 100);
  const capped = coupon.maxDiscount ? Math.min(rawPercent, coupon.maxDiscount) : rawPercent;
  return {
    valid: true,
    discount: Math.min(capped, subtotal),
    waivesDelivery: false,
  };
}

export function calculateBill(
  cart: CartItem[],
  products: Product[],
  coupon: Coupon | null,
  tip: number
): BillSummary {
  const productMap = new Map(products.map((p) => [p.id, p]));
  const lines: ResolvedCartLine[] = [];

  for (const item of cart) {
    if (item.quantity <= 0) continue;
    const product = productMap.get(item.productId);
    if (!product) continue;
    const variant = resolveProductVariant(product, item.variantId);
    lines.push({
      product,
      variantId: variant.id,
      unit: variant.label,
      price: variant.price,
      mrp: variant.mrp,
      quantity: item.quantity,
      lineTotal: variant.price * item.quantity,
      lineMrpTotal: variant.mrp * item.quantity,
    });
  }

  const itemCount = lines.reduce((sum, l) => sum + l.quantity, 0);
  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const mrpTotal = lines.reduce((sum, l) => sum + l.lineMrpTotal, 0);
  const itemDiscount = Math.max(0, mrpTotal - subtotal);

  const freeDeliveryShortfall =
    subtotal === 0 ? FREE_DELIVERY_THRESHOLD : Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const rawDeliveryFee =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : BASE_DELIVERY_FEE;

  const couponEval = evaluateCoupon(coupon, subtotal, rawDeliveryFee);
  const couponDiscount = couponEval.valid ? couponEval.discount : 0;
  const deliveryFee = couponEval.valid && couponEval.waivesDelivery ? 0 : rawDeliveryFee;
  const deliverySaved = rawDeliveryFee - deliveryFee;

  const handlingFee = itemCount > 0 ? HANDLING_FEE : 0;
  const safeTip = itemCount > 0 ? Math.max(0, tip) : 0;
  const grandTotal = Math.max(0, subtotal - couponDiscount + deliveryFee + handlingFee + safeTip);
  const totalSavings =
    itemDiscount +
    couponDiscount +
    deliverySaved +
    (subtotal >= FREE_DELIVERY_THRESHOLD ? BASE_DELIVERY_FEE : 0);

  return {
    lines,
    itemCount,
    subtotal,
    mrpTotal,
    itemDiscount,
    couponDiscount,
    deliveryFee,
    handlingFee,
    tip: safeTip,
    grandTotal,
    totalSavings,
    freeDeliveryShortfall,
  };
}
