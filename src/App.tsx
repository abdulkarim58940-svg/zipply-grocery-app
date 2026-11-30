import { useEffect, useMemo, useState } from 'react';
import { Bike, ChevronRight } from 'lucide-react';
import type {
  AddressOption,
  CartItem,
  Coupon,
  DeliveryInstructions,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
} from './types';
import { CATEGORIES, PRODUCTS, SAVED_ADDRESSES } from './data/catalog';
import { calculateBill } from './utils/pricing';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { CategoryBrowseView } from './components/CategoryBrowseView';
import { CartDrawer } from './components/CartDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { LocationModal } from './components/LocationModal';
import { AccountModal } from './components/AccountModal';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { Footer } from './components/Footer';

const STORAGE_KEYS = {
  CART: 'zipply_cart_v1',
  ORDERS: 'zipply_orders_v1',
  ADDRESSES: 'zipply_addresses_v1',
  SELECTED_ADDRESS: 'zipply_selected_address_v1',
  USER: 'zipply_user_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  const [addresses, setAddresses] = useState<AddressOption[]>(() =>
    readStorage(STORAGE_KEYS.ADDRESSES, SAVED_ADDRESSES)
  );
  const [selectedAddressId, setSelectedAddressId] = useState<string>(() =>
    readStorage(STORAGE_KEYS.SELECTED_ADDRESS, SAVED_ADDRESSES[0].id)
  );
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.CART, []));
  const [orders, setOrders] = useState<Order[]>(() => readStorage(STORAGE_KEYS.ORDERS, []));
  const [user, setUser] = useState<{ name: string; phone: string } | null>(() =>
    readStorage(STORAGE_KEYS.USER, null)
  );

  const [viewMode, setViewMode] = useState<'home' | 'category' | 'search'>('home');
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [cartOpen, setCartOpen] = useState(false);
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [detailState, setDetailState] = useState<{ product: Product; variantId: string } | null>(null);
  const [trackingOrderId, setTrackingOrderId] = useState<string | null>(null);

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [tip, setTip] = useState(0);
  const [instructions, setInstructions] = useState<DeliveryInstructions>({
    contactless: false,
    noBell: false,
    leaveWithGuard: false,
    note: '',
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ADDRESSES, JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SELECTED_ADDRESS, JSON.stringify(selectedAddressId));
  }, [selectedAddressId]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }, [user]);

  // Automatic live order progression simulation
  useEffect(() => {
    const hasActive = orders.some((o) => o.status !== 'delivered');
    if (!hasActive) return;

    const timer = window.setInterval(() => {
      setOrders((prev) =>
        prev.map((o) => {
          if (o.status === 'placed') return { ...o, status: 'packing' };
          if (o.status === 'packing') return { ...o, status: 'on_the_way' };
          if (o.status === 'on_the_way') return { ...o, status: 'delivered' };
          return o;
        })
      );
    }, 12000);

    return () => window.clearInterval(timer);
  }, [orders]);

  const selectedAddress = useMemo(
    () => addresses.find((a) => a.id === selectedAddressId) ?? addresses[0],
    [addresses, selectedAddressId]
  );

  const bill = useMemo(
    () => calculateBill(cart, PRODUCTS, appliedCoupon, tip),
    [cart, appliedCoupon, tip]
  );

  const getCartQty = (productId: string, variantId: string) => {
    const found = cart.find((i) => i.productId === productId && i.variantId === variantId);
    return found ? found.quantity : 0;
  };

  const addToCart = (productId: string, variantId: string) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.productId === productId && i.variantId === variantId);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { productId, variantId, quantity: 1 }];
    });
  };

  const updateCartQty = (productId: string, variantId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleSelectCategory = (categoryId: string) => {
    setActiveCategoryId(categoryId);
    setViewMode('category');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (q: string) => {
    if (!q.trim()) {
      setViewMode('home');
      return;
    }
    setActiveCategoryId(null);
    setViewMode('search');
  };

  const handlePlaceOrder = () => {
    if (bill.lines.length === 0) return;

    const newOrder: Order = {
      id: `ZP${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      items: bill.lines.map((l) => ({
        productId: l.product.id,
        variantId: l.variantId,
        name: l.product.name,
        brand: l.product.brand,
        unit: l.unit,
        price: l.price,
        mrp: l.mrp,
        quantity: l.quantity,
        artType: l.product.artType,
        artBg: l.product.artBg,
        artAccent: l.product.artAccent,
        artLabel: l.product.artLabel,
      })),
      itemCount: bill.itemCount,
      subtotal: bill.subtotal,
      mrpTotal: bill.mrpTotal,
      couponDiscount: bill.couponDiscount,
      deliveryFee: bill.deliveryFee,
      handlingFee: bill.handlingFee,
      tip: bill.tip,
      total: bill.grandTotal,
      totalSavings: bill.totalSavings,
      couponCode: appliedCoupon?.code,
      paymentMethod,
      address: selectedAddress,
      instructions,
      status: 'placed',
      etaMinutes: selectedAddress.etaMinutes,
      rider: {
        name: 'Rohan Sharma',
        phone: '+919876543210',
        rating: 4.9,
        vehicle: 'EV Scooter • TS-09-ZP-421',
      },
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setAppliedCoupon(null);
    setTip(0);
    setCartOpen(false);
    setTrackingOrderId(newOrder.id);
  };

  const advanceOrderStatus = (orderId: string) => {
    const nextMap: Record<OrderStatus, OrderStatus> = {
      placed: 'packing',
      packing: 'on_the_way',
      on_the_way: 'delivered',
      delivered: 'delivered',
    };
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextMap[o.status] } : o))
    );
  };

  const handleReorder = (order: Order) => {
    setCart(
      order.items.map((item) => ({
        productId: item.productId,
        variantId: item.variantId,
        quantity: item.quantity,
      }))
    );
    setCartOpen(true);
  };

  const activeCategory = useMemo(
    () => CATEGORIES.find((c) => c.id === activeCategoryId) ?? null,
    [activeCategoryId]
  );

  const upsellProducts = useMemo(() => {
    const inCartIds = new Set(cart.map((c) => c.productId));
    return PRODUCTS.filter(
      (p) =>
        !inCartIds.has(p.id) &&
        ['snacks-munchies', 'cold-drinks-juices', 'sweet-tooth', 'paan-corner'].includes(
          p.categoryId
        )
    ).slice(0, 6);
  }, [cart]);

  const activeOrder = useMemo(
    () => orders.find((o) => o.status !== 'delivered') ?? null,
    [orders]
  );

  const trackedOrder = useMemo(
    () => orders.find((o) => o.id === trackingOrderId) ?? null,
    [orders, trackingOrderId]
  );

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header
        selectedAddress={selectedAddress}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        onGoHome={() => {
          setViewMode('home');
          setActiveCategoryId(null);
          setSearchQuery('');
        }}
        onOpenLocationModal={() => setLocationModalOpen(true)}
        onOpenAccountModal={() => setAccountModalOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onSelectProduct={(product) =>
          setDetailState({ product, variantId: product.variants?.[0]?.id ?? 'default' })
        }
        cartItemCount={bill.itemCount}
        cartTotal={bill.grandTotal}
        allProducts={PRODUCTS}
        userName={user?.name ?? null}
        getCartQty={getCartQty}
        onAddToCart={addToCart}
        onUpdateQty={updateCartQty}
      />

      {activeOrder && (
        <div className="live-order-strip">
          <div className="live-order-strip-inner">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Bike size={16} />
              Live Order #{activeOrder.id}:{' '}
              <strong>{activeOrder.status.replace(/_/g, ' ').toUpperCase()}</strong> • Arriving in{' '}
              {activeOrder.etaMinutes} mins to {activeOrder.address.locality}
            </span>
            <button
              type="button"
              onClick={() => setTrackingOrderId(activeOrder.id)}
              style={{
                background: '#ffffff',
                color: '#0C831F',
                border: 'none',
                borderRadius: 8,
                padding: '5px 12px',
                fontWeight: 800,
                fontSize: 12,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              Track Live <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}

      <div style={{ flex: 1 }}>
        {viewMode === 'home' ? (
          <HomeView
            categories={CATEGORIES}
            products={PRODUCTS}
            etaMinutes={selectedAddress.etaMinutes}
            onSelectCategory={handleSelectCategory}
            onSelectProduct={(product, variantId) => setDetailState({ product, variantId })}
            getCartQty={getCartQty}
            onAddToCart={addToCart}
            onUpdateQty={updateCartQty}
          />
        ) : (
          <CategoryBrowseView
            category={viewMode === 'category' ? activeCategory : null}
            searchQuery={searchQuery}
            allCategories={CATEGORIES}
            products={PRODUCTS}
            etaMinutes={selectedAddress.etaMinutes}
            onBackHome={() => {
              setViewMode('home');
              setActiveCategoryId(null);
            }}
            onSelectCategory={handleSelectCategory}
            onSelectProduct={(product, variantId) => setDetailState({ product, variantId })}
            getCartQty={getCartQty}
            onAddToCart={addToCart}
            onUpdateQty={updateCartQty}
          />
        )}
      </div>

      <Footer categories={CATEGORIES} onSelectCategory={handleSelectCategory} />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        bill={bill}
        selectedAddress={selectedAddress}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={setAppliedCoupon}
        tip={tip}
        onSetTip={setTip}
        instructions={instructions}
        onChangeInstructions={setInstructions}
        paymentMethod={paymentMethod}
        onChangePaymentMethod={setPaymentMethod}
        onUpdateQty={updateCartQty}
        onAddToCart={addToCart}
        onOpenLocationModal={() => setLocationModalOpen(true)}
        onPlaceOrder={handlePlaceOrder}
        upsellProducts={upsellProducts}
      />

      <ProductDetailModal
        key={detailState?.product.id ?? 'none'}
        product={detailState?.product ?? null}
        initialVariantId={detailState?.variantId ?? 'default'}
        etaMinutes={selectedAddress.etaMinutes}
        similarProducts={
          detailState
            ? PRODUCTS.filter(
                (p) =>
                  p.categoryId === detailState.product.categoryId &&
                  p.id !== detailState.product.id
              )
            : []
        }
        onClose={() => setDetailState(null)}
        onSelectProduct={(product, variantId) => setDetailState({ product, variantId })}
        getCartQty={getCartQty}
        onAddToCart={addToCart}
        onUpdateQty={updateCartQty}
      />

      <LocationModal
        open={locationModalOpen}
        onClose={() => setLocationModalOpen(false)}
        addresses={addresses}
        selectedAddressId={selectedAddress.id}
        onSelectAddress={(addr) => setSelectedAddressId(addr.id)}
        onAddAddress={(addr) => setAddresses((prev) => [addr, ...prev])}
      />

      <AccountModal
        open={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
        user={user}
        onLogin={setUser}
        onLogout={() => setUser(null)}
        orders={orders}
        onTrackOrder={(order) => setTrackingOrderId(order.id)}
        onReorder={handleReorder}
      />

      <OrderTrackingModal
        order={trackedOrder}
        onClose={() => setTrackingOrderId(null)}
        onAdvanceStatus={advanceOrderStatus}
      />
    </div>
  );
}

export default App;
