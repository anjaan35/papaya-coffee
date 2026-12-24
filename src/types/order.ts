export interface PackOption {
  id: string;
  name: string;
  shortLabel: string;
  boxes: number;
  supplyText: string;
  price: number;
  mrp: number;
  badge?: string;
  perBoxPrice: number;
  highlights: string;
}

export interface ShippingMethod {
  id: 'standard' | 'express';
  label: string;
  eta: string;
  price: number;
  description: string;
}

export interface AddressInfo {
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
  addressType: 'Home' | 'Office';
  notes: string;
}

export type OrderStage =
  | 'PLACED'
  | 'PAYMENT_VERIFY'
  | 'PACKED'
  | 'IN_TRANSIT'
  | 'DELIVERED';

export interface OrderRecord {
  trackingId: string;
  orderRef: string;
  createdAt: string;
  estimatedDispatch: string;
  estimatedDelivery: string;
  pack: PackOption;
  quantity: number;
  subtotal: number;
  promoCode: string | null;
  discount: number;
  shippingMethod: ShippingMethod;
  shipping: number;
  total: number;
  address: AddressInfo;
  paymentMethod: 'UPI_QR' | 'COD';
  utrNumber: string;
  paymentScreenshotName?: string;
  paymentStatus: 'VERIFICATION_PENDING' | 'COD_PENDING' | 'CONFIRMED';
  currentStage: OrderStage;
}

export interface IngredientItem {
  id: string;
  name: string;
  latinOrTag: string;
  role: string;
  description: string;
  benefits: string[];
  accentColor: string;
}

export interface ReviewSlot {
  id: string;
  imagePath: string;
  fileName: string;
  caption: string;
  customerLabel: string;
  location: string;
  packPurchased: string;
  rating: number;
}

export interface GalleryImageItem {
  src: string;
  fileName: string;
  alt: string;
  label: string;
  aspectHint: string;
  fit?: 'cover' | 'contain';
  bgClass?: string;
}
