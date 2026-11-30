import React, { useState } from 'react';
import { Clock } from 'lucide-react';
import type { Product } from '../types';
import { resolveProductVariant } from '../utils/pricing';
import { ProductArtwork } from './ProductArtwork';

interface ProductCardProps {
  product: Product;
  etaOverride?: number;
  gridMode?: boolean;
  getCartQty: (productId: string, variantId: string) => number;
  onAddToCart: (productId: string, variantId: string) => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onOpenDetail: (product: Product, selectedVariantId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  etaOverride,
  gridMode = false,
  getCartQty,
  onAddToCart,
  onUpdateQty,
  onOpenDetail,
}) => {
  const initialVariantId = product.variants?.[0]?.id ?? 'default';
  const [selectedVariantId, setSelectedVariantId] = useState(initialVariantId);

  const activeVariant = resolveProductVariant(product, selectedVariantId);
  const qty = getCartQty(product.id, activeVariant.id);
  const discountPct =
    activeVariant.mrp > activeVariant.price
      ? Math.round(((activeVariant.mrp - activeVariant.price) / activeVariant.mrp) * 100)
      : 0;

  return (
    <article
      className={`product-card ${gridMode ? 'grid-mode' : ''}`}
      onClick={() => onOpenDetail(product, activeVariant.id)}
      style={{ cursor: 'pointer' }}
    >
      {discountPct >= 5 && (
        <span className="discount-ribbon">{discountPct}% OFF</span>
      )}

      <div>
        <ProductArtwork
          artType={product.artType}
          bg={product.artBg}
          accent={product.artAccent}
          label={product.artLabel}
          size="md"
        />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
          <span className="eta-pill" style={{ marginTop: 0 }}>
            <Clock size={10} />
            {etaOverride ?? product.etaMinutes} MINS
          </span>
          {product.dietary && (
            <span
              title={product.dietary === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
              style={{
                width: 13,
                height: 13,
                borderRadius: 3,
                border: `1.5px solid ${product.dietary === 'veg' ? '#0C831F' : '#B91C1C'}`,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: product.dietary === 'veg' ? '#0C831F' : '#B91C1C',
                }}
              />
            </span>
          )}
        </div>

        <h3 className="product-title">{product.name}</h3>
      </div>

      <div>
        {product.variants && product.variants.length > 1 ? (
          <select
            className="variant-select"
            value={activeVariant.id}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => setSelectedVariantId(e.target.value)}
            aria-label={`Select pack size for ${product.name}`}
          >
            {product.variants.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label} — ₹{v.price}
              </option>
            ))}
          </select>
        ) : (
          <div className="product-unit-static">{activeVariant.label}</div>
        )}

        <div className="product-card-footer" onClick={(e) => e.stopPropagation()}>
          <div className="price-col">
            <span className="price-now">₹{activeVariant.price}</span>
            {activeVariant.mrp > activeVariant.price && (
              <span className="price-mrp">₹{activeVariant.mrp}</span>
            )}
          </div>

          {qty === 0 ? (
            <button
              type="button"
              className="add-btn"
              onClick={() => onAddToCart(product.id, activeVariant.id)}
            >
              ADD
            </button>
          ) : (
            <div className="qty-stepper" aria-label={`Quantity for ${product.name}`}>
              <button
                type="button"
                onClick={() => onUpdateQty(product.id, activeVariant.id, -1)}
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span>{qty}</span>
              <button
                type="button"
                onClick={() => onUpdateQty(product.id, activeVariant.id, 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
