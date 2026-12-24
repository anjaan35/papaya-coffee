import { OrderRecord, OrderStage } from '../types/order';
import { SITE_CONFIG } from '../config/siteConfig';

const STORAGE_KEY = 'juzfit_orders_v1';

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function generateTrackingId(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let rand = '';
  for (let i = 0; i < 4; i++) {
    rand += chars[Math.floor(Math.random() * chars.length)];
  }
  const num = Math.floor(10 + Math.random() * 89);
  return `JZF-${yy}${mm}-${rand}${num}`;
}

export function generateOrderRef(): string {
  const num = Math.floor(10000 + Math.random() * 89999);
  return `ORD-${num}`;
}

export function addBusinessDays(start: Date, days: number): string {
  const date = new Date(start);
  let added = 0;
  while (added < days) {
    date.setDate(date.getDate() + 1);
    const day = date.getDay();
    if (day !== 0) added++;
  }
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function buildUpiUri(amount: number, orderRef: string): string {
  const params = new URLSearchParams({
    pa: SITE_CONFIG.payment.upiId,
    pn: SITE_CONFIG.payment.merchantName,
    am: amount.toFixed(2),
    cu: 'INR',
    tn: `Juzfit Coffee ${orderRef}`,
  });
  return `upi://pay?${params.toString()}`;
}

export function loadOrders(): OrderRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: OrderRecord): OrderRecord[] {
  const existing = loadOrders().filter((o) => o.trackingId !== order.trackingId);
  const next = [order, ...existing].slice(0, 20);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota issues gracefully
  }
  return next;
}

export function findOrderByTrackingId(id: string): OrderRecord | undefined {
  const cleaned = id.trim().toUpperCase();
  if (!cleaned) return undefined;
  return loadOrders().find(
    (o) =>
      o.trackingId.toUpperCase() === cleaned ||
      o.orderRef.toUpperCase() === cleaned
  );
}

export function buildWhatsAppOrderUrl(order: OrderRecord): string {
  const addr = order.address;
  const message = [
    `Hello ${SITE_CONFIG.brandName}!`,
    `I just placed an order on your website:`,
    ``,
    `Tracking ID: ${order.trackingId}`,
    `Order Ref: ${order.orderRef}`,
    `Pack: ${order.pack.name} x ${order.quantity}`,
    `Shipping: ${order.shippingMethod?.label ?? 'Standard Discreet Shipping'} (${order.shipping === 0 ? 'FREE' : `+${formatINR(order.shipping)}`})`,
    `Total Payable: ${formatINR(order.total)}`,
    `Payment: ${order.paymentMethod === 'UPI_QR' ? 'Online Prepaid UPI QR' : 'Cash on Delivery'}${order.utrNumber ? ` (UTR: ${order.utrNumber})` : ''}`,
    order.paymentScreenshotName ? `Payment Proof Attached: ${order.paymentScreenshotName}` : '',
    ``,
    `Shipping Address:`,
    `${addr.fullName} (${addr.phone})`,
    `${addr.addressLine1}${addr.landmark ? `, ${addr.landmark}` : ''}`,
    `${addr.city}, ${addr.state} - ${addr.pincode}`,
  ].join('\n');

  const base = SITE_CONFIG.contact.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`
    : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const ORDER_STAGES: {
  key: OrderStage;
  title: string;
  desc: string;
}[] = [
  {
    key: 'PLACED',
    title: 'Order Placed & Tracking Generated',
    desc: 'Your order details and unique Tracking ID have been created.',
  },
  {
    key: 'PAYMENT_VERIFY',
    title: 'Payment Verification',
    desc: 'Confirming your UPI QR transaction / COD confirmation.',
  },
  {
    key: 'PACKED',
    title: 'Packed in Discreet Parcel',
    desc: 'Sealed in an unmarked box ready for courier pickup (1–2 days).',
  },
  {
    key: 'IN_TRANSIT',
    title: 'In Transit',
    desc: 'On the way to your destination city across India.',
  },
  {
    key: 'DELIVERED',
    title: 'Delivered',
    desc: 'Handed over safely to the recipient address.',
  },
];

export function getStageIndex(stage: OrderStage): number {
  return ORDER_STAGES.findIndex((s) => s.key === stage);
}
