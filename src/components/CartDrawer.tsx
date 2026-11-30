import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  CreditCard,
  Info,
  MapPin,
  Receipt,
  ShieldCheck,
  Smartphone,
  Tag,
  Truck,
  Wallet,
  X,
} from 'lucide-react';
import type {
  AddressOption,
  Coupon,
  DeliveryInstructions,
  PaymentMethod,
  Product,
} from '../types';
import { COUPONS } from '../data/catalog';
import { evaluateCoupon, type BillSummary } from '../utils/pricing';
import { ProductArtwork } from './ProductArtwork';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  bill: BillSummary;
  selectedAddress: AddressOption;
  appliedCoupon: Coupon | null;
  onApplyCoupon: (coupon: Coupon | null) => void;
  tip: number;
  onSetTip: (tip: number) => void;
  instructions: DeliveryInstructions;
  onChangeInstructions: (next: DeliveryInstructions) => void;
  paymentMethod: PaymentMethod;
  onChangePaymentMethod: (method: PaymentMethod) => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onAddToCart: (productId: string, variantId: string) => void;
  onOpenLocationModal: () => void;
  onPlaceOrder: () => void;
  upsellProducts: Product[];
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  bill,
  selectedAddress,
  appliedCoupon,
  onApplyCoupon,
  tip,
  onSetTip,
  instructions,
  onChangeInstructions,
  paymentMethod,
  onChangePaymentMethod,
  onUpdateQty,
  onAddToCart,
  onOpenLocationModal,
  onPlaceOrder,
  upsellProducts,
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<string | null>(null);
  const [showCoupons, setShowCoupons] = useState(false);

  if (!open) return null;

  const handleManualCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    const match = COUPONS.find((c) => c.code === code);
    if (!match) {
      setCouponMsg(`Invalid coupon "${code}". Try ZIPPLY50, FRESH20, or FREEDEL.`);
      return;
    }
    const check = evaluateCoupon(match, bill.subtotal, 25);
    if (!check.valid) {
      setCouponMsg(check.reason ?? 'Coupon not applicable yet.');
      return;
    }
    onApplyCoupon(match);
    setCouponMsg(`Applied ${match.code}!`);
    setCouponInput('');
    setShowCoupons(false);
  };

  return (
    <div className="overlay-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="My Cart">
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div
          style={{
            background: '#ffffff',
            padding: '14px 18px',
            borderBottom: '1px solid #ececec',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>My Cart</h2>
            {bill.totalSavings > 0 && (
              <div style={{ fontSize: 12, fontWeight: 700, color: '#2563EB', marginTop: 2 }}>
                Your total savings: ₹{bill.totalSavings}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: '1px solid #e5e7eb',
              background: '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {bill.lines.length === 0 ? (
            <div
              style={{
                background: '#ffffff',
                borderRadius: 16,
                padding: '44px 20px',
                textAlign: 'center',
                marginTop: 24,
              }}
            >
              <div style={{ fontSize: 40, marginBottom: 10 }}>🛒</div>
              <h3 style={{ margin: '0 0 6px', fontSize: 17, fontWeight: 800 }}>
                You don&apos;t have any items in your cart
              </h3>
              <p style={{ margin: '0 0 18px', fontSize: 13.5, color: '#666' }}>
                Your favorite groceries and daily essentials are just 10 minutes away!
              </p>
              <button
                type="button"
                onClick={onClose}
                style={{
                  background: '#0C831F',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 10,
                  padding: '10px 22px',
                  fontWeight: 700,
                  fontSize: 14,
                }}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <>
              {/* Delivery ETA + Free Delivery Banner */}
              <div style={{ background: '#ffffff', borderRadius: 14, padding: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 12,
                      background: '#F0F9F1',
                      color: '#0C831F',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Clock size={22} />
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 800 }}>
                      Delivery in {selectedAddress.etaMinutes} minutes
                    </div>
                    <div style={{ fontSize: 12.5, color: '#666' }}>
                      Shipment of {bill.itemCount} {bill.itemCount === 1 ? 'item' : 'items'} • {selectedAddress.hubName}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 10,
                    padding: '8px 10px',
                    borderRadius: 10,
                    background: bill.freeDeliveryShortfall === 0 ? '#ECFDF5' : '#EFF6FF',
                    color: bill.freeDeliveryShortfall === 0 ? '#065F46' : '#1E40AF',
                    fontSize: 12,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <Truck size={14} />
                  {bill.freeDeliveryShortfall === 0
                    ? 'Yay! FREE delivery unlocked on this order'
                    : `Add items worth ₹${bill.freeDeliveryShortfall} more for FREE delivery`}
                </div>
              </div>

              {/* Cart Items */}
              <div style={{ background: '#ffffff', borderRadius: 14, padding: '8px 14px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {bill.lines.map((line) => (
                  <div
                    key={`${line.product.id}-${line.variantId}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      padding: '8px 0',
                      borderBottom: '1px solid #f4f4f4',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                      <ProductArtwork
                        artType={line.product.artType}
                        bg={line.product.artBg}
                        accent={line.product.artAccent}
                        label={line.product.artLabel}
                        size="sm"
                      />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 13.5, fontWeight: 600, lineHeight: 1.25 }}>
                          {line.product.name}
                        </div>
                        <div style={{ fontSize: 12, color: '#666', marginTop: 2 }}>{line.unit}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                          <span style={{ fontSize: 13.5, fontWeight: 700 }}>₹{line.lineTotal}</span>
                          {line.lineMrpTotal > line.lineTotal && (
                            <span style={{ fontSize: 11.5, color: '#999', textDecoration: 'line-through' }}>
                              ₹{line.lineMrpTotal}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="qty-stepper" style={{ flexShrink: 0 }}>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(line.product.id, line.variantId, -1)}
                        aria-label={`Remove one ${line.product.name}`}
                      >
                        -
                      </button>
                      <span>{line.quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(line.product.id, line.variantId, 1)}
                        aria-label={`Add one ${line.product.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Before you checkout Upsell */}
              {upsellProducts.length > 0 && (
                <div style={{ background: '#ffffff', borderRadius: 14, padding: 14 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 10 }}>
                    Before you checkout
                  </div>
                  <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4 }}>
                    {upsellProducts.map((p) => {
                      const vId = p.variants?.[0]?.id ?? 'default';
                      return (
                        <div
                          key={p.id}
                          style={{
                            flex: '0 0 132px',
                            border: '1px solid #ececec',
                            borderRadius: 10,
                            padding: 8,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                          }}
                        >
                          <ProductArtwork
                            artType={p.artType}
                            bg={p.artBg}
                            accent={p.artAccent}
                            label={p.artLabel}
                            size="sm"
                          />
                          <div style={{ fontSize: 12, fontWeight: 600, marginTop: 6, lineHeight: 1.25 }}>
                            {p.name}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                            <span style={{ fontSize: 12.5, fontWeight: 700 }}>₹{p.price}</span>
                            <button
                              type="button"
                              className="add-btn"
                              style={{ minWidth: 50, height: 26, fontSize: 11.5 }}
                              onClick={() => onAddToCart(p.id, vId)}
                            >
                              ADD
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Coupon Section */}
              <div style={{ background: '#ffffff', borderRadius: 14, padding: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Tag size={16} color="#0C831F" />
                    <span style={{ fontSize: 13.5, fontWeight: 700 }}>
                      {appliedCoupon ? `Coupon ${appliedCoupon.code} applied` : 'Use Coupons'}
                    </span>
                  </div>
                  {appliedCoupon ? (
                    <button
                      type="button"
                      onClick={() => {
                        onApplyCoupon(null);
                        setCouponMsg(null);
                      }}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        color: '#DC2626',
                        fontSize: 12.5,
                        fontWeight: 700,
                      }}
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowCoupons((s) => !s)}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        color: '#0C831F',
                        fontSize: 12.5,
                        fontWeight: 700,
                      }}
                    >
                      {showCoupons ? 'Hide' : 'View offers'}
                    </button>
                  )}
                </div>

                {showCoupons && (
                  <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <form onSubmit={handleManualCoupon} style={{ display: 'flex', gap: 8 }}>
                      <input
                        type="text"
                        placeholder="Enter code (e.g. ZIPPLY50)"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        style={{
                          flex: 1,
                          border: '1px solid #ddd',
                          borderRadius: 8,
                          padding: '7px 10px',
                          fontSize: 13,
                          textTransform: 'uppercase',
                        }}
                      />
                      <button
                        type="submit"
                        style={{
                          background: '#0C831F',
                          color: '#fff',
                          border: 'none',
                          borderRadius: 8,
                          padding: '7px 14px',
                          fontWeight: 700,
                          fontSize: 12.5,
                        }}
                      >
                        Apply
                      </button>
                    </form>

                    {COUPONS.map((c) => {
                      const check = evaluateCoupon(c, bill.subtotal, 25);
                      return (
                        <div
                          key={c.code}
                          style={{
                            border: '1px dashed #cbd5e1',
                            borderRadius: 10,
                            padding: '8px 10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 10,
                            background: check.valid ? '#F0F9F1' : '#fafafa',
                          }}
                        >
                          <div>
                            <div style={{ fontSize: 12.5, fontWeight: 800 }}>
                              {c.code} • {c.title}
                            </div>
                            <div style={{ fontSize: 11.5, color: '#666' }}>{c.description}</div>
                          </div>
                          <button
                            type="button"
                            disabled={!check.valid}
                            onClick={() => {
                              onApplyCoupon(c);
                              setCouponMsg(`Applied ${c.code}!`);
                              setShowCoupons(false);
                            }}
                            style={{
                              border: 'none',
                              borderRadius: 7,
                              padding: '5px 10px',
                              fontSize: 12,
                              fontWeight: 700,
                              background: check.valid ? '#0C831F' : '#e5e7eb',
                              color: check.valid ? '#fff' : '#888',
                              cursor: check.valid ? 'pointer' : 'not-allowed',
                            }}
                          >
                            Apply
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                {couponMsg && (
                  <div style={{ marginTop: 6, fontSize: 12, color: appliedCoupon ? '#0C831F' : '#DC2626', fontWeight: 600 }}>
                    {couponMsg}
                  </div>
                )}
              </div>

              {/* Delivery Instructions & Tip */}
              <div style={{ background: '#ffffff', borderRadius: 14, padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 8 }}>
                    Delivery instructions
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {[
                      { key: 'noBell' as const, label: 'Avoid ringing bell' },
                      { key: 'contactless' as const, label: 'Leave at door' },
                      { key: 'leaveWithGuard' as const, label: 'Leave with guard' },
                    ].map((opt) => {
                      const active = instructions[opt.key];
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() =>
                            onChangeInstructions({ ...instructions, [opt.key]: !active })
                          }
                          style={{
                            padding: '6px 10px',
                            borderRadius: 8,
                            border: `1px solid ${active ? '#0C831F' : '#e5e7eb'}`,
                            background: active ? '#F0F9F1' : '#fff',
                            color: active ? '#0C831F' : '#444',
                            fontSize: 12,
                            fontWeight: 600,
                          }}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 6 }}>
                    Tip your delivery partner
                  </div>
                  <div style={{ fontSize: 11.5, color: '#666', marginBottom: 8 }}>
                    100% of your tip goes directly to your Zipply rider
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {[0, 10, 20, 30, 50].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => onSetTip(val)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: 8,
                          border: `1px solid ${tip === val ? '#0C831F' : '#e5e7eb'}`,
                          background: tip === val ? '#F0F9F1' : '#fff',
                          color: tip === val ? '#0C831F' : '#333',
                          fontSize: 12.5,
                          fontWeight: 700,
                        }}
                      >
                        {val === 0 ? 'None' : `₹${val}`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bill Details */}
              <div style={{ background: '#ffffff', borderRadius: 14, padding: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 800, marginBottom: 10 }}>
                  <Receipt size={15} />
                  Bill details
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 13 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#555' }}>Items total</span>
                    <span>
                      {bill.mrpTotal > bill.subtotal && (
                        <span style={{ color: '#999', textDecoration: 'line-through', marginRight: 6 }}>
                          ₹{bill.mrpTotal}
                        </span>
                      )}
                      <strong>₹{bill.subtotal}</strong>
                    </span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#555', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      Delivery charge <Info size={12} color="#999" />
                    </span>
                    <span style={{ fontWeight: 700, color: bill.deliveryFee === 0 ? '#0C831F' : '#1C1C1C' }}>
                      {bill.deliveryFee === 0 ? 'FREE' : `₹${bill.deliveryFee}`}
                    </span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#555' }}>Handling charge</span>
                    <span>₹{bill.handlingFee}</span>
                  </div>

                  {bill.couponDiscount > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#0C831F', fontWeight: 700 }}>
                      <span>Coupon discount ({appliedCoupon?.code})</span>
                      <span>-₹{bill.couponDiscount}</span>
                    </div>
                  )}

                  {bill.tip > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#555' }}>Delivery partner tip</span>
                      <span>₹{bill.tip}</span>
                    </div>
                  )}

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      borderTop: '1px solid #ececec',
                      paddingTop: 8,
                      marginTop: 4,
                      fontSize: 15,
                      fontWeight: 800,
                    }}
                  >
                    <span>Grand total</span>
                    <span>₹{bill.grandTotal}</span>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div style={{ background: '#ffffff', borderRadius: 14, padding: 14 }}>
                <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 8 }}>
                  Payment method
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {[
                    { id: 'upi' as const, label: 'UPI (GPay / PhonePe)', icon: <Smartphone size={14} /> },
                    { id: 'card' as const, label: 'Credit / Debit Card', icon: <CreditCard size={14} /> },
                    { id: 'wallet' as const, label: 'Zipply Wallet', icon: <Wallet size={14} /> },
                    { id: 'cod' as const, label: 'Cash on Delivery', icon: <CheckCircle2 size={14} /> },
                  ].map((pm) => {
                    const selected = paymentMethod === pm.id;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => onChangePaymentMethod(pm.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                          padding: '8px 10px',
                          borderRadius: 9,
                          border: `1.5px solid ${selected ? '#0C831F' : '#e5e7eb'}`,
                          background: selected ? '#F0F9F1' : '#fff',
                          color: selected ? '#0C831F' : '#333',
                          fontSize: 12,
                          fontWeight: 700,
                          textAlign: 'left',
                        }}
                      >
                        {pm.icon}
                        <span>{pm.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Cancellation policy */}
              <div
                style={{
                  background: '#ffffff',
                  borderRadius: 14,
                  padding: '10px 14px',
                  fontSize: 11.5,
                  color: '#666',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 8,
                }}
              >
                <ShieldCheck size={16} color="#0C831F" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  Orders cannot be cancelled once packed for delivery. Full refund on damaged or missing items.
                </span>
              </div>
            </>
          )}
        </div>

        {/* Sticky Checkout Bar */}
        {bill.lines.length > 0 && (
          <div
            style={{
              background: '#ffffff',
              borderTop: '1px solid #e5e7eb',
              padding: '12px 16px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 10,
                fontSize: 12.5,
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: '#444' }}>
                <MapPin size={13} color="#0C831F" />
                Delivering to <strong>{selectedAddress.label}</strong> ({selectedAddress.locality})
              </span>
              <button
                type="button"
                onClick={onOpenLocationModal}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: '#0C831F',
                  fontWeight: 700,
                  fontSize: 12.5,
                }}
              >
                Change
              </button>
            </div>

            <button
              type="button"
              onClick={onPlaceOrder}
              style={{
                width: '100%',
                background: '#0C831F',
                color: '#ffffff',
                border: 'none',
                borderRadius: 12,
                padding: '12px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontWeight: 800,
                fontSize: 15,
              }}
            >
              <span>
                ₹{bill.grandTotal}{' '}
                <span style={{ fontSize: 11.5, fontWeight: 500, opacity: 0.9 }}>TOTAL</span>
              </span>
              <span>Place Order →</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
