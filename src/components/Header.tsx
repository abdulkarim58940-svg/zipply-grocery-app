import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, MapPin, Search, ShoppingCart, User, X, Zap } from 'lucide-react';
import type { AddressOption, Product } from '../types';
import { SEARCH_SUGGESTIONS } from '../data/catalog';
import { ProductArtwork } from './ProductArtwork';

interface HeaderProps {
  selectedAddress: AddressOption;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  onGoHome: () => void;
  onOpenLocationModal: () => void;
  onOpenAccountModal: () => void;
  onOpenCart: () => void;
  onSelectProduct: (product: Product) => void;
  cartItemCount: number;
  cartTotal: number;
  allProducts: Product[];
  userName: string | null;
  getCartQty: (productId: string, variantId: string) => number;
  onAddToCart: (productId: string, variantId: string) => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
}

export const Header: React.FC<HeaderProps> = ({
  selectedAddress,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onGoHome,
  onOpenLocationModal,
  onOpenAccountModal,
  onOpenCart,
  onSelectProduct,
  cartItemCount,
  cartTotal,
  allProducts,
  userName,
  getCartQty,
  onAddToCart,
  onUpdateQty,
}) => {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPlaceholderIndex((i) => (i + 1) % SEARCH_SUGGESTIONS.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const trimmed = searchQuery.trim().toLowerCase();
  const quickMatches = trimmed
    ? allProducts
        .filter(
          (p) =>
            p.name.toLowerCase().includes(trimmed) ||
            p.brand.toLowerCase().includes(trimmed) ||
            p.description.toLowerCase().includes(trimmed)
        )
        .slice(0, 6)
    : [];

  return (
    <header className="zipply-header">
      <div className="zipply-header-inner">
        <button
          type="button"
          className="zipply-logo"
          onClick={onGoHome}
          aria-label="Zipply Home"
        >
          <span className="zipply-logo-wordmark">
            <span className="zipply-logo-zip">zip</span>
            <span className="zipply-logo-ply">ply</span>
          </span>
          <span
            style={{
              background: '#FFF9E6',
              border: '1px solid #F8CB46',
              borderRadius: 999,
              padding: '2px 7px',
              fontSize: 10,
              fontWeight: 800,
              color: '#854D0E',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Zap size={10} fill="#F59E0B" color="#F59E0B" />
            10M
          </span>
        </button>

        <div className="header-divider" />

        <button
          type="button"
          className="location-trigger"
          onClick={onOpenLocationModal}
          aria-label="Change delivery location"
        >
          <span className="location-eta">
            Delivery in {selectedAddress.etaMinutes} minutes
          </span>
          <span className="location-sub">
            <MapPin size={12} style={{ flexShrink: 0 }} />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {selectedAddress.label} - {selectedAddress.locality}, {selectedAddress.city}
            </span>
            <ChevronDown size={14} style={{ flexShrink: 0 }} />
          </span>
        </button>

        <div className="search-wrap" ref={wrapRef}>
          <form
            className="search-box"
            onSubmit={(e) => {
              e.preventDefault();
              setDropdownOpen(false);
              onSearchSubmit(searchQuery);
            }}
          >
            <Search size={18} color="#333333" />
            <input
              type="text"
              className="search-input"
              value={searchQuery}
              onFocus={() => setDropdownOpen(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setDropdownOpen(true);
              }}
              placeholder={`Search "${SEARCH_SUGGESTIONS[placeholderIndex]}"`}
              aria-label="Search groceries and essentials"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  setDropdownOpen(false);
                }}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: '#777',
                  display: 'flex',
                  padding: 4,
                }}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </form>

          {dropdownOpen && trimmed.length > 0 && (
            <div className="search-dropdown" role="listbox">
              {quickMatches.length === 0 ? (
                <div style={{ padding: '16px 12px', textAlign: 'center', color: '#666', fontSize: 13.5 }}>
                  No products matching &ldquo;{searchQuery}&rdquo;. Try milk, bread, chips, or coffee.
                </div>
              ) : (
                <>
                  {quickMatches.map((product) => {
                    const defaultVariant = product.variants?.[0]?.id ?? 'default';
                    const qty = getCartQty(product.id, defaultVariant);
                    return (
                      <div
                        key={product.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 12,
                          padding: '8px 10px',
                          borderRadius: 10,
                          cursor: 'pointer',
                        }}
                        onClick={() => {
                          setDropdownOpen(false);
                          onSelectProduct(product);
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                          <ProductArtwork
                            artType={product.artType}
                            bg={product.artBg}
                            accent={product.artAccent}
                            label={product.artLabel}
                            size="sm"
                          />
                          <div style={{ minWidth: 0 }}>
                            <div
                              style={{
                                fontSize: 13.5,
                                fontWeight: 600,
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                              }}
                            >
                              {product.name}
                            </div>
                            <div style={{ fontSize: 12, color: '#666' }}>
                              {product.unit} • <strong>₹{product.price}</strong>
                            </div>
                          </div>
                        </div>

                        <div onClick={(e) => e.stopPropagation()}>
                          {qty === 0 ? (
                            <button
                              type="button"
                              className="add-btn"
                              onClick={() => onAddToCart(product.id, defaultVariant)}
                            >
                              ADD
                            </button>
                          ) : (
                            <div className="qty-stepper">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(product.id, defaultVariant, -1)}
                              >
                                -
                              </button>
                              <span>{qty}</span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(product.id, defaultVariant, 1)}
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => {
                      setDropdownOpen(false);
                      onSearchSubmit(searchQuery);
                    }}
                    style={{
                      width: '100%',
                      padding: '10px',
                      marginTop: 4,
                      border: 'none',
                      borderTop: '1px solid #f0f0f0',
                      background: '#fafafa',
                      borderRadius: '0 0 8px 8px',
                      color: '#0C831F',
                      fontWeight: 700,
                      fontSize: 13,
                    }}
                  >
                    View all results for &ldquo;{searchQuery}&rdquo; →
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        <div className="header-actions">
          <button type="button" className="account-btn" onClick={onOpenAccountModal}>
            <User size={18} />
            <span>{userName ? userName.split(' ')[0] : 'Login'}</span>
          </button>

          <button type="button" className="cart-btn" onClick={onOpenCart}>
            <ShoppingCart size={18} />
            {cartItemCount > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1.15 }}>
                <span style={{ fontSize: 12.5, fontWeight: 700 }}>
                  {cartItemCount} {cartItemCount === 1 ? 'item' : 'items'}
                </span>
                <span style={{ fontSize: 13, fontWeight: 800 }}>₹{cartTotal}</span>
              </div>
            ) : (
              <span>My Cart</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
