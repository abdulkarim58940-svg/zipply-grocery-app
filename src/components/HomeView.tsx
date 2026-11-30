import React, { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import type { Category, Product } from '../types';
import { HOME_SHELVES } from '../data/catalog';
import { ProductArtwork } from './ProductArtwork';
import { ProductCard } from './ProductCard';

interface HomeViewProps {
  categories: Category[];
  products: Product[];
  etaMinutes: number;
  onSelectCategory: (categoryId: string) => void;
  onSelectProduct: (product: Product, variantId: string) => void;
  getCartQty: (productId: string, variantId: string) => number;
  onAddToCart: (productId: string, variantId: string) => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
}

const ShelfCarousel: React.FC<{
  title: string;
  categoryId: string;
  products: Product[];
  etaMinutes: number;
  onSeeAll: (categoryId: string) => void;
  onSelectProduct: (product: Product, variantId: string) => void;
  getCartQty: (productId: string, variantId: string) => number;
  onAddToCart: (productId: string, variantId: string) => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
}> = ({
  title,
  categoryId,
  products,
  etaMinutes,
  onSeeAll,
  onSelectProduct,
  getCartQty,
  onAddToCart,
  onUpdateQty,
}) => {
  const rowRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (dir: number) => {
    rowRef.current?.scrollBy({ left: dir * 600, behavior: 'smooth' });
  };

  return (
    <section className="shelf-section">
      <div className="shelf-header">
        <h2 className="shelf-title">{title}</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label={`Scroll ${title} left`}
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              border: '1px solid #e5e7eb',
              background: '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label={`Scroll ${title} right`}
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              border: '1px solid #e5e7eb',
              background: '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChevronRight size={16} />
          </button>
          <button type="button" className="see-all-btn" onClick={() => onSeeAll(categoryId)}>
            see all
          </button>
        </div>
      </div>

      <div className="shelf-row" ref={rowRef}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            etaOverride={etaMinutes}
            getCartQty={getCartQty}
            onAddToCart={onAddToCart}
            onUpdateQty={onUpdateQty}
            onOpenDetail={onSelectProduct}
          />
        ))}
      </div>
    </section>
  );
};

export const HomeView: React.FC<HomeViewProps> = ({
  categories,
  products,
  etaMinutes,
  onSelectCategory,
  onSelectProduct,
  getCartQty,
  onAddToCart,
  onUpdateQty,
}) => {
  return (
    <main className="container">
      {/* Main Hero Banner */}
      <section className="hero-banner">
        <div style={{ maxWidth: 560 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: 'rgba(255,255,255,0.18)',
              padding: '4px 10px',
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
              marginBottom: 10,
            }}
          >
            <Sparkles size={13} />
            ZIPPLY EXPRESS • {etaMinutes} MINS DOORSTEP DELIVERY
          </div>
          <h1
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 'clamp(26px, 3.2vw, 38px)',
              fontWeight: 800,
              margin: '0 0 8px',
              lineHeight: 1.12,
            }}
          >
            Paan corner &amp; daily essentials, delivered in {etaMinutes} mins
          </h1>
          <p style={{ margin: 0, fontSize: 15, opacity: 0.94 }}>
            Fresh farm vegetables, chilled dairy, late-night munchies &amp; pharmacy staples from your neighborhood Zipply dark store.
          </p>
          <button
            type="button"
            className="hero-cta"
            onClick={() => onSelectCategory('dairy-bread-eggs')}
          >
            Shop Now <ArrowRight size={15} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: 12, flexShrink: 0 }}>
          <div style={{ width: 96 }}>
            <ProductArtwork artType="milk" bg="rgba(255,255,255,0.92)" accent="#0C831F" label="FRESH" size="md" />
          </div>
          <div style={{ width: 96 }}>
            <ProductArtwork artType="chips" bg="rgba(255,255,255,0.92)" accent="#EA580C" label="SNACKS" size="md" />
          </div>
          <div style={{ width: 96 }}>
            <ProductArtwork artType="tomato" bg="rgba(255,255,255,0.92)" accent="#DC2626" size="md" />
          </div>
        </div>
      </section>

      {/* 3-Card Promo Trio (Blinkit signature) */}
      <section className="promo-trio">
        <button
          type="button"
          className="promo-card"
          style={{ background: 'linear-gradient(135deg, #0EA5A4 0%, #0369A1 100%)', color: '#fff' }}
          onClick={() => onSelectCategory('pharma-wellness')}
        >
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.2 }}>
              Pharmacy at your doorstep!
            </div>
            <div style={{ fontSize: 13, opacity: 0.92, marginTop: 6 }}>
              Cough syrups, pain relief sprays, ORS &amp; first aid
            </div>
          </div>
          <span
            style={{
              background: '#fff',
              color: '#0369A1',
              fontSize: 12,
              fontWeight: 800,
              padding: '6px 12px',
              borderRadius: 8,
              width: 'fit-content',
              marginTop: 14,
            }}
          >
            Order Now
          </span>
        </button>

        <button
          type="button"
          className="promo-card"
          style={{ background: 'linear-gradient(135deg, #F8CB46 0%, #F59E0B 100%)', color: '#1C1C1C' }}
          onClick={() => onSelectCategory('pet-care')}
        >
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.2 }}>
              Pet Care supplies in minutes
            </div>
            <div style={{ fontSize: 13, opacity: 0.88, marginTop: 6 }}>
              Dog &amp; cat food, treats, toys &amp; more
            </div>
          </div>
          <span
            style={{
              background: '#1C1C1C',
              color: '#fff',
              fontSize: 12,
              fontWeight: 800,
              padding: '6px 12px',
              borderRadius: 8,
              width: 'fit-content',
              marginTop: 14,
            }}
          >
            Order Now
          </span>
        </button>

        <button
          type="button"
          className="promo-card"
          style={{ background: 'linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%)', color: '#1E293B' }}
          onClick={() => onSelectCategory('baby-care')}
        >
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.2 }}>
              No time for a diaper run?
            </div>
            <div style={{ fontSize: 13, opacity: 0.85, marginTop: 6 }}>
              Get baby care essentials in {etaMinutes} minutes
            </div>
          </div>
          <span
            style={{
              background: '#1E293B',
              color: '#fff',
              fontSize: 12,
              fontWeight: 800,
              padding: '6px 12px',
              borderRadius: 8,
              width: 'fit-content',
              marginTop: 14,
            }}
          >
            Order Now
          </span>
        </button>
      </section>

      {/* 20-Tile Category Icon Grid */}
      <section className="category-grid" aria-label="Shop by Category">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className="category-tile"
            onClick={() => onSelectCategory(cat.id)}
          >
            <div className="category-tile-icon" style={{ background: cat.accentBg }}>
              <ProductArtwork
                artType={cat.artType}
                bg="transparent"
                accent="#0C831F"
                size="sm"
              />
            </div>
            <span className="category-tile-name">{cat.shortName}</span>
          </button>
        ))}
      </section>

      {/* Product Carousels */}
      {HOME_SHELVES.map((shelf) => {
        const shelfProducts = products.filter((p) => p.categoryId === shelf.categoryId);
        return (
          <ShelfCarousel
            key={shelf.categoryId}
            title={shelf.title}
            categoryId={shelf.categoryId}
            products={shelfProducts}
            etaMinutes={etaMinutes}
            onSeeAll={onSelectCategory}
            onSelectProduct={onSelectProduct}
            getCartQty={getCartQty}
            onAddToCart={onAddToCart}
            onUpdateQty={onUpdateQty}
          />
        );
      })}
    </main>
  );
};
