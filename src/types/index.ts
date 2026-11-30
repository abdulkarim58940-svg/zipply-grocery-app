export interface Subcategory {
  id: string;
  name: string;
  artType: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  accentBg: string;
  artType: string;
  subcategories: Subcategory[];
}

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  mrp: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  categoryId: string;
  subcategoryId: string;
  unit: string;
  price: number;
  mrp: number;
  etaMinutes: number;
  variants?: ProductVariant[];
  badge?: string;
  dietary?: 'veg' | 'non-veg';
  description: string;
  shelfLife: string;
  origin: string;
  keyFeatures: string[];
  artType: string;
  artBg: string;
  artAccent: string;
  artLabel?: string;
  inStock: boolean;
  rating: number;
}

export interface AddressOption {
  id: string;
  label: 'Home' | 'Work' | 'Other';
  addressLine: string;
  locality: string;
  city: string;
  etaMinutes: number;
  hubName: string;
  distanceKm: number;
}

export interface Coupon {
  code: string;
  title: string;
  description: string;
  discountType: 'flat' | 'percent' | 'free_delivery';
  value: number;
  minOrder: number;
  maxDiscount?: number;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export type OrderStatus = 'placed' | 'packing' | 'on_the_way' | 'delivered';

export interface DeliveryInstructions {
  contactless: boolean;
  noBell: boolean;
  leaveWithGuard: boolean;
  note: string;
}

export type PaymentMethod = 'upi' | 'card' | 'wallet' | 'cod';

export interface OrderItemSnapshot {
  productId: string;
  variantId: string;
  name: string;
  brand: string;
  unit: string;
  price: number;
  mrp: number;
  quantity: number;
  artType: string;
  artBg: string;
  artAccent: string;
  artLabel?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  items: OrderItemSnapshot[];
  itemCount: number;
  subtotal: number;
  mrpTotal: number;
  couponDiscount: number;
  deliveryFee: number;
  handlingFee: number;
  tip: number;
  total: number;
  totalSavings: number;
  couponCode?: string;
  paymentMethod: PaymentMethod;
  address: AddressOption;
  instructions: DeliveryInstructions;
  status: OrderStatus;
  etaMinutes: number;
  rider: {
    name: string;
    phone: string;
    rating: number;
    vehicle: string;
  };
}
