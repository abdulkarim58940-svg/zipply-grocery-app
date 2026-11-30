import { describe, expect, it } from 'vitest';
import { COUPONS, PRODUCTS } from '../data/catalog';
import {
  BASE_DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
  HANDLING_FEE,
  calculateBill,
  evaluateCoupon,
  resolveProductVariant,
} from './pricing';

describe('Zipply pricing & cart engine', () => {
  it('returns zeroed totals for an empty cart', () => {
    const bill = calculateBill([], PRODUCTS, null, 20);
    expect(bill.itemCount).toBe(0);
    expect(bill.subtotal).toBe(0);
    expect(bill.deliveryFee).toBe(0);
    expect(bill.handlingFee).toBe(0);
    expect(bill.tip).toBe(0);
    expect(bill.grandTotal).toBe(0);
    expect(bill.freeDeliveryShortfall).toBe(FREE_DELIVERY_THRESHOLD);
  });

  it('charges delivery fee below threshold and waives above threshold', () => {
    const milk = PRODUCTS.find((p) => p.id === 'amul-taaza-milk')!;
    const lowBill = calculateBill(
      [{ productId: milk.id, variantId: '500ml', quantity: 1 }],
      PRODUCTS,
      null,
      0
    );
    expect(lowBill.subtotal).toBe(27);
    expect(lowBill.deliveryFee).toBe(BASE_DELIVERY_FEE);
    expect(lowBill.handlingFee).toBe(HANDLING_FEE);
    expect(lowBill.grandTotal).toBe(27 + BASE_DELIVERY_FEE + HANDLING_FEE);

    const highBill = calculateBill(
      [{ productId: milk.id, variantId: '1l', quantity: 4 }],
      PRODUCTS,
      null,
      10
    );
    expect(highBill.subtotal).toBe(216);
    expect(highBill.deliveryFee).toBe(0);
    expect(highBill.freeDeliveryShortfall).toBe(0);
    expect(highBill.grandTotal).toBe(216 + HANDLING_FEE + 10);
  });

  it('validates and applies flat, percentage, and free-delivery coupons accurately', () => {
    const zipply50 = COUPONS.find((c) => c.code === 'ZIPPLY50')!;
    const fresh20 = COUPONS.find((c) => c.code === 'FRESH20')!;
    const freedel = COUPONS.find((c) => c.code === 'FREEDEL')!;

    expect(evaluateCoupon(zipply50, 200, 25).valid).toBe(false);
    expect(evaluateCoupon(zipply50, 300, 0)).toEqual({
      valid: true,
      discount: 50,
      waivesDelivery: false,
    });

    // 20% of 500 is 100, capped at maxDiscount 80
    expect(evaluateCoupon(fresh20, 500, 0).discount).toBe(80);

    // FREEDEL waives delivery fee on orders between ₹99 and ₹198
    const atta = PRODUCTS.find((p) => p.id === 'aashirvaad-shudh-atta')!;
    const juiceWithoutCoupon = calculateBill(
      [{ productId: 'real-orange-juice', variantId: 'default', quantity: 1 }],
      PRODUCTS,
      null,
      0
    );
    expect(juiceWithoutCoupon.deliveryFee).toBe(BASE_DELIVERY_FEE);

    const juiceWithFreedel = calculateBill(
      [{ productId: 'real-orange-juice', variantId: 'default', quantity: 1 }],
      PRODUCTS,
      freedel,
      0
    );
    expect(juiceWithFreedel.deliveryFee).toBe(0);

    const bigBill = calculateBill(
      [{ productId: atta.id, variantId: '10kg', quantity: 1 }],
      PRODUCTS,
      zipply50,
      0
    );
    expect(bigBill.couponDiscount).toBe(50);
    expect(bigBill.grandTotal).toBe(459 - 50 + HANDLING_FEE);
  });

  it('resolves product variants safely and falls back to first variant', () => {
    const milk = PRODUCTS.find((p) => p.id === 'amul-taaza-milk')!;
    expect(resolveProductVariant(milk, '1l').price).toBe(54);
    expect(resolveProductVariant(milk, 'nonexistent').id).toBe('500ml');
  });
});
