import React, { useMemo, useState } from 'react';
import { ArrowLeft, SlidersHorizontal } from 'lucide-react';
import type { Category, Product } from '../types';
import { ProductArtwork } from './ProductArtwork';
import { ProductCard } from './ProductCard';

interface CategoryBrowseViewProps {
  category: Category | null;
  searchQuery: string;
  allCategories: Category[];
  products: Product[];
  etaMinutes: number;
  onBackHome: () => void;
  onSelectCategory: (categoryId: string) => void;
  onSelectProduct: (product: Product, variantId: string) => void;
  getCartQty: (productId: string, variantId: string) => number;
  onAddToCart: (productId: string, variantId: string) => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
}

type SortOption = 'relevance' | 'price_asc' | 'price_desc' | 'discount';

export const CategoryBrowseView: React.FC<CategoryBrowseViewProps> = ({
  category,
  searchQuery,
  allCategories,
  products,
  etaMinutes,
  onBackHome,
  onSelectCategory,
  onSelectProduct,
  getCartQty,
  onAddToCart,
  onUpdateQty,
}) => {
  const [selectedSubId, setSelectedSubId] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [vegOnly, setVegOnly] = useState(false);

  const filteredProducts = useMemo(() => {
    let list = products;
    if (category) {
      list = list.filter((p) => p.categoryId === category.id);
      if (selectedSubId !== 'all') {
        list = list.filter((p) => p.subcategoryId === selectedSubId);
      }
    } else if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (vegOnly) {
      list = list.filter((p) => p.dietary !== 'non-veg');
    }

    const sorted = [...list];
    if (sortBy === 'price_asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      sorted.sort((a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp);
    }
    return sorted;
  }, [category, products, searchQuery, selectedSubId, sortBy, vegOnly]);

  return (
    <main className="container" style={{ paddingTop: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            onClick={onBackHome}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: '#f4f6fb',
              border: '1px solid #e5e7eb',
              borderRadius: 10,
              padding: '7px 12px',
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            <ArrowLeft size={15} /> Back
          </button>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>
            {category ? `Buy ${category.name} Online` : `Search results for "${searchQuery}"`}
          </h1>
        </div>

        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', maxWidth: '100%' }}>
          {allCategories.slice(0, 6).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setSelectedSubId('all');
                onSelectCategory(c.id);
              }}
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                border: `1px solid ${category?.id === c.id ? '#0C831F' : '#e5e7eb'}`,
                background: category?.id === c.id ? '#F0F9F1' : '#ffffff',
                color: category?.id === c.id ? '#0C831F' : '#444',
                fontSize: 12.5,
                fontWeight: 600,
                whiteSpace: 'nowrap',
              }}
            >
              {c.shortName}
            </button>
          ))}
        </div>
      </div>

      <div className="category-layout">
        {category ? (
          <aside className="subcategory-sidebar">
            <button
              type="button"
              className={`subcategory-item ${selectedSubId === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedSubId('all')}
            >
              <ProductArtwork artType={category.artType} bg={category.accentBg} size="sm" />
              <span>All {category.shortName}</span>
            </button>
            {category.subcategories.map((sub) => (
              <button
                key={sub.id}
                type="button"
                className={`subcategory-item ${selectedSubId === sub.id ? 'active' : ''}`}
                onClick={() => setSelectedSubId(sub.id)}
              >
                <ProductArtwork artType={sub.artType} bg={category.accentBg} size="sm" />
                <span>{sub.name}</span>
              </button>
            ))}
          </aside>
        ) : (
          <aside className="subcategory-sidebar">
            <div style={{ padding: '12px 14px', fontSize: 12, fontWeight: 700, color: '#666' }}>
              BROWSE CATEGORIES
            </div>
            {allCategories.slice(0, 10).map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="subcategory-item"
                onClick={() => {
                  setSelectedSubId('all');
                  onSelectCategory(cat.id);
                }}
              >
                <ProductArtwork artType={cat.artType} bg={cat.accentBg} size="sm" />
                <span>{cat.shortName}</span>
              </button>
            ))}
          </aside>
        )}

        <section className="category-main">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              background: '#ffffff',
              padding: '10px 14px',
              borderRadius: 12,
              border: '1px solid #ececec',
            }}
          >
            <span style={{ fontSize: 13.5, fontWeight: 700, color: '#444' }}>
              Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
            </span>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={vegOnly}
                  onChange={(e) => setVegOnly(e.target.checked)}
                />
                Veg only
              </label>

              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <SlidersHorizontal size={14} color="#666" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  style={{
                    border: '1px solid #e5e7eb',
                    borderRadius: 8,
                    padding: '5px 10px',
                    fontSize: 13,
                    fontWeight: 600,
                    background: '#fff',
                  }}
                  aria-label="Sort products"
                >
                  <option value="relevance">Sort: Relevance</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="discount">Discount: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div style={{ padding: '60px 20px', textAlign: 'center', color: '#666' }}>
              <h3 style={{ margin: '0 0 8px' }}>No matching products found</h3>
              <p style={{ margin: 0, fontSize: 14 }}>
                Try clearing filters or browsing another category.
              </p>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  etaOverride={etaMinutes}
                  gridMode
                  getCartQty={getCartQty}
                  onAddToCart={onAddToCart}
                  onUpdateQty={onUpdateQty}
                  onOpenDetail={onSelectProduct}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};
