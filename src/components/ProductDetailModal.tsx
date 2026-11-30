import React, { useState } from 'react';
import { Clock, ShieldCheck, Star, X } from 'lucide-react';
import type { Product } from '../types';
import { resolveProductVariant } from '../utils/pricing';
import { ProductArtwork } from './ProductArtwork';

interface ProductDetailModalProps {
  product: Product | null;
  initialVariantId: string;
  etaMinutes: number;
  similarProducts: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product, variantId: string) => void;
  getCartQty: (productId: string, variantId: string) => number;
  onAddToCart: (productId: string, variantId: string) => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  initialVariantId,
  etaMinutes,
  similarProducts,
  onClose,
  onSelectProduct,
  getCartQty,
  onAddToCart,
  onUpdateQty,
}) => {
  const [variantId, setVariantId] = useState(initialVariantId);

  if (!product) return null;

  const activeVariant = resolveProductVariant(product, variantId);
  const qty = getCartQty(product.id, activeVariant.id);
  const discountPct =
    activeVariant.mrp > activeVariant.price
      ? Math.round(((activeVariant.mrp - activeVariant.price) / activeVariant.mrp) * 100)
      : 0;

  return (
    <div className="overlay-backdrop centered" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal-card"
        style={{ maxWidth: 780, padding: 24, position: 'relative' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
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

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
          <div>
            <ProductArtwork
              artType={product.artType}
              bg={product.artBg}
              accent={product.artAccent}
              label={product.artLabel}
              size="lg"
            />
            <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
              <span className="eta-pill" style={{ marginTop: 0 }}>
                <Clock size={12} /> {etaMinutes} MINS DELIVERY
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  fontSize: 12,
                  fontWeight: 700,
                  background: '#FEFCE8',
                  color: '#854D0E',
                  padding: '3px 8px',
                  borderRadius: 6,
                }}
              >
                <Star size={12} fill="#F59E0B" color="#F59E0B" /> {product.rating}
              </span>
            </div>
          </div>

          <div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0C831F', marginBottom: 4 }}>
              {product.brand}
            </div>
            <h2 style={{ margin: '0 0 10px', fontSize: 22, fontWeight: 800, lineHeight: 1.25 }}>
              {product.name}
            </h2>

            {product.variants && product.variants.length > 0 ? (
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#666', marginBottom: 8 }}>
                  Select Unit
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {product.variants.map((v) => {
                    const selected = v.id === activeVariant.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setVariantId(v.id)}
                        style={{
                          padding: '8px 14px',
                          borderRadius: 10,
                          border: `1.5px solid ${selected ? '#0C831F' : '#e5e7eb'}`,
                          background: selected ? '#F0F9F1' : '#fff',
                          textAlign: 'left',
                        }}
                      >
                        <div style={{ fontSize: 12.5, fontWeight: 700 }}>{v.label}</div>
                        <div style={{ fontSize: 12, color: '#444' }}>
                          <strong>₹{v.price}</strong>{' '}
                          {v.mrp > v.price && (
                            <span style={{ textDecoration: 'line-through', color: '#999' }}>₹{v.mrp}</span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div style={{ fontSize: 13.5, color: '#666', marginBottom: 14 }}>
                Pack size: <strong>{activeVariant.label}</strong>
              </div>
            )}

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                background: '#f8fafc',
                borderRadius: 12,
                marginBottom: 16,
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 22, fontWeight: 800 }}>₹{activeVariant.price}</span>
                  {activeVariant.mrp > activeVariant.price && (
                    <span style={{ fontSize: 14, color: '#999', textDecoration: 'line-through' }}>
                      MRP ₹{activeVariant.mrp}
                    </span>
                  )}
                  {discountPct > 0 && (
                    <span
                      style={{
                        fontSize: 11.5,
                        fontWeight: 800,
                        background: '#2563EB',
                        color: '#fff',
                        padding: '2px 7px',
                        borderRadius: 5,
                      }}
                    >
                      {discountPct}% OFF
                    </span>
                  )}
                </div>
                <div style={{ fontSize: 11, color: '#666', marginTop: 2 }}>
                  (Inclusive of all taxes)
                </div>
              </div>

              {qty === 0 ? (
                <button
                  type="button"
                  className="add-btn"
                  style={{ minWidth: 96, height: 38, fontSize: 14 }}
                  onClick={() => onAddToCart(product.id, activeVariant.id)}
                >
                  ADD
                </button>
              ) : (
                <div className="qty-stepper" style={{ minWidth: 96, height: 38, fontSize: 15 }}>
                  <button
                    type="button"
                    onClick={() => onUpdateQty(product.id, activeVariant.id, -1)}
                  >
                    -
                  </button>
                  <span>{qty}</span>
                  <button
                    type="button"
                    onClick={() => onUpdateQty(product.id, activeVariant.id, 1)}
                  >
                    +
                  </button>
                </div>
              )}
            </div>

            <div style={{ fontSize: 13.5, color: '#444', lineHeight: 1.5, marginBottom: 14 }}>
              {product.description}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12.5, color: '#555' }}>
              <div>
                <strong>Key Features:</strong> {product.keyFeatures.join(' • ')}
              </div>
              <div>
                <strong>Shelf Life:</strong> {product.shelfLife} • <strong>Origin:</strong> {product.origin}
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: '#0C831F', fontWeight: 600 }}>
                <ShieldCheck size={14} /> 100% genuine quality assured by Zipply
              </div>
            </div>
          </div>
        </div>

        {similarProducts.length > 0 && (
          <div style={{ marginTop: 24, borderTop: '1px solid #ececec', paddingTop: 16 }}>
            <h3 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 800 }}>Similar products</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 10 }}>
              {similarProducts.slice(0, 4).map((sp) => {
                const vId = sp.variants?.[0]?.id ?? 'default';
                return (
                  <div
                    key={sp.id}
                    onClick={() => onSelectProduct(sp, vId)}
                    style={{
                      border: '1px solid #ececec',
                      borderRadius: 10,
                      padding: 10,
                      cursor: 'pointer',
                    }}
                  >
                    <ProductArtwork
                      artType={sp.artType}
                      bg={sp.artBg}
                      accent={sp.artAccent}
                      label={sp.artLabel}
                      size="sm"
                    />
                    <div style={{ fontSize: 12.5, fontWeight: 600, marginTop: 6 }}>{sp.name}</div>
                    <div style={{ fontSize: 12.5, fontWeight: 800, marginTop: 4 }}>₹{sp.price}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
