import React from 'react';
import {
  Bike,
  CheckCircle2,
  Clock,
  MapPin,
  PackageCheck,
  Phone,
  ShieldCheck,
  Star,
  Store,
  X,
} from 'lucide-react';
import type { Order, OrderStatus } from '../types';
import { ProductArtwork } from './ProductArtwork';

interface OrderTrackingModalProps {
  order: Order | null;
  onClose: () => void;
  onAdvanceStatus: (orderId: string) => void;
}

const STAGES: Array<{ key: OrderStatus; label: string; desc: string }> = [
  { key: 'placed', label: 'Order Placed', desc: 'Sent to nearest Zipply dark store' },
  { key: 'packing', label: 'Packing Order', desc: 'Picker is collecting your items' },
  { key: 'on_the_way', label: 'Out for Delivery', desc: 'Rider is zipping to your doorstep' },
  { key: 'delivered', label: 'Delivered', desc: 'Enjoy your groceries!' },
];

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  order,
  onClose,
  onAdvanceStatus,
}) => {
  if (!order) return null;

  const activeIdx = STAGES.findIndex((s) => s.key === order.status);
  const riderProgressPct =
    order.status === 'placed'
      ? 12
      : order.status === 'packing'
        ? 36
        : order.status === 'on_the_way'
          ? 74
          : 100;

  return (
    <div className="overlay-backdrop centered" onClick={onClose} role="dialog" aria-modal="true" aria-label="Order Tracking">
      <div className="modal-card" style={{ maxWidth: 640, overflow: 'hidden' }} onClick={(e) => e.stopPropagation()}>
        {/* Top Green ETA Header */}
        <div
          style={{
            background: order.status === 'delivered' ? '#0C831F' : 'linear-gradient(120deg, #0C831F 0%, #15803D 100%)',
            color: '#fff',
            padding: '18px 22px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.9 }}>
              ORDER #{order.id}
            </div>
            <h2 style={{ margin: '4px 0 0', fontSize: 22, fontWeight: 800 }}>
              {order.status === 'delivered'
                ? 'Order Delivered!'
                : `Arriving in ${Math.max(1, order.etaMinutes - activeIdx * 2)} minutes`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tracking modal"
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: 'none',
              background: 'rgba(255,255,255,0.2)',
              color: '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Animated Route Map */}
          <div
            style={{
              background: '#F4F7FB',
              border: '1px solid #e5e7eb',
              borderRadius: 14,
              padding: '16px 18px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, color: '#444', marginBottom: 12 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Store size={14} color="#0C831F" /> {order.address.hubName}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <MapPin size={14} color="#DC2626" /> {order.address.locality}
              </span>
            </div>

            <div style={{ position: 'relative', height: 34, display: 'flex', alignItems: 'center' }}>
              <div style={{ width: '100%', height: 6, background: '#e5e7eb', borderRadius: 999 }}>
                <div
                  style={{
                    width: `${riderProgressPct}%`,
                    height: '100%',
                    background: '#0C831F',
                    borderRadius: 999,
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: `calc(${riderProgressPct}% - 16px)`,
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: '#F8CB46',
                  border: '2px solid #0C831F',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'left 0.4s ease',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.16)',
                }}
              >
                <Bike size={16} color="#1C1C1C" />
              </div>
            </div>

            {order.status !== 'delivered' && (
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}>
                <button
                  type="button"
                  onClick={() => onAdvanceStatus(order.id)}
                  style={{
                    border: '1px solid #0C831F',
                    background: '#F0F9F1',
                    color: '#0C831F',
                    borderRadius: 8,
                    padding: '5px 12px',
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  Simulate Next Delivery Stage →
                </button>
              </div>
            )}
          </div>

          {/* 4-Stage Timeline */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {STAGES.map((stage, idx) => {
              const done = idx <= activeIdx;
              const current = idx === activeIdx;
              return (
                <div
                  key={stage.key}
                  style={{
                    padding: 10,
                    borderRadius: 12,
                    border: `1.5px solid ${current ? '#0C831F' : done ? '#bbf7d0' : '#ececec'}`,
                    background: done ? '#F0F9F1' : '#fafafa',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                    {done ? (
                      <CheckCircle2 size={15} color="#0C831F" />
                    ) : (
                      <Clock size={15} color="#9ca3af" />
                    )}
                    <span style={{ fontSize: 12, fontWeight: 800, color: done ? '#0C831F' : '#6b7280' }}>
                      {stage.label}
                    </span>
                  </div>
                  <div style={{ fontSize: 11, color: '#666', lineHeight: 1.3 }}>{stage.desc}</div>
                </div>
              );
            })}
          </div>

          {/* Rider Card */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 14px',
              borderRadius: 12,
              border: '1px solid #ececec',
              background: '#fff',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: '50%',
                  background: '#FFF9E6',
                  border: '1.5px solid #F8CB46',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  color: '#854D0E',
                }}
              >
                {order.rider.name
                  .split(' ')
                  .map((p) => p[0])
                  .join('')}
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800 }}>
                  {order.rider.name}{' '}
                  <span style={{ fontSize: 12, color: '#0C831F', marginLeft: 4 }}>
                    <Star size={11} fill="#F59E0B" color="#F59E0B" /> {order.rider.rating}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: '#666' }}>
                  Delivery Partner • {order.rider.vehicle}
                </div>
              </div>
            </div>
            <a
              href={`tel:${order.rider.phone}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 12px',
                borderRadius: 9,
                background: '#F0F9F1',
                color: '#0C831F',
                fontWeight: 700,
                fontSize: 12.5,
              }}
            >
              <Phone size={14} /> Call Rider
            </a>
          </div>

          {/* Items Summary */}
          <div style={{ border: '1px solid #ececec', borderRadius: 12, padding: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 800 }}>
                <PackageCheck size={16} color="#0C831F" /> {order.itemCount} items in this shipment
              </span>
              <span style={{ fontSize: 14, fontWeight: 800 }}>Paid ₹{order.total}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 170, overflowY: 'auto' }}>
              {order.items.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 13 }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <ProductArtwork
                      artType={item.artType}
                      bg={item.artBg}
                      accent={item.artAccent}
                      label={item.artLabel}
                      size="sm"
                    />
                    <div>
                      <div style={{ fontWeight: 600 }}>{item.name}</div>
                      <div style={{ fontSize: 11.5, color: '#666' }}>
                        {item.unit} × {item.quantity}
                      </div>
                    </div>
                  </div>
                  <strong>₹{item.price * item.quantity}</strong>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: 10,
                paddingTop: 10,
                borderTop: '1px solid #f2f2f2',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 12,
                color: '#0C831F',
                fontWeight: 600,
              }}
            >
              <ShieldCheck size={14} /> Saved ₹{order.totalSavings} on this order
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
