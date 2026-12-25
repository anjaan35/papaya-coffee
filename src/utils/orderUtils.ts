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

export function buildUpiUri(
  amount: number,
  orderRef: string,
  scheme: 'upi' | 'phonepe' | 'gpay' | 'paytm' = 'upi'
): string {
  const params = new URLSearchParams({
    pa: SITE_CONFIG.payment.upiId,
    pn: SITE_CONFIG.payment.merchantName,
    am: amount.toFixed(2),
    cu: 'INR',
    tn: `Juzfit Coffee ${orderRef}`,
  });
  const query = params.toString();
  switch (scheme) {
    case 'phonepe':
      return `phonepe://pay?${query}`;
    case 'gpay':
      return `tez://upi/pay?${query}`;
    case 'paytm':
      return `paytmmp://pay?${query}`;
    default:
      return `upi://pay?${query}`;
  }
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

export function updateOrder(updated: OrderRecord): OrderRecord[] {
  const existing = loadOrders();
  const next = existing.map((o) =>
    o.trackingId === updated.trackingId ? updated : o
  );
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota issues
  }
  return next;
}

export function deleteOrderById(trackingId: string): OrderRecord[] {
  const next = loadOrders().filter((o) => o.trackingId !== trackingId);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota issues
  }
  return next;
}

export function buildCustomerWhatsAppStatusUrl(order: OrderRecord): string {
  const stageLabel =
    ORDER_STAGES.find((s) => s.key === order.currentStage)?.title ??
    order.currentStage;
  const message = [
    `Hello ${order.address.fullName}!`,
    `Update for your ${SITE_CONFIG.brandName} order:`,
    ``,
    `Tracking ID: ${order.trackingId}`,
    `Plan: ${order.pack.name} x ${order.quantity}`,
    `Shipping: ${order.shippingMethod?.label ?? 'Standard Shipping'} (${order.shipping === 0 ? 'FREE' : `+${formatINR(order.shipping)}`})`,
    `Total: ${formatINR(order.total)}`,
    `Current Status: ${stageLabel}`,
    `Est. Delivery: ${order.estimatedDelivery}`,
    ``,
    `Thank you for ordering with us!`,
  ].join('\n');
  const digits = order.address.phone.replace(/\D/g, '');
  const phone = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function exportOrdersToCsv(orders: OrderRecord[]): void {
  const headers = [
    'Tracking ID',
    'Order Ref',
    'Date',
    'Customer Name',
    'Phone',
    'Email',
    'Address',
    'Landmark',
    'City',
    'State',
    'PIN Code',
    'Address Type',
    'Plan (Size)',
    'Qty',
    'Shipping Method',
    'Shipping Fee (INR)',
    'Promo Code',
    'Discount (INR)',
    'Total (INR)',
    'Payment Mode',
    'UTR Number',
    'Payment Proof',
    'Payment Status',
    'Order Stage',
    'Notes',
  ];

  const escape = (val: string | number | undefined | null) =>
    `"${String(val ?? '').replace(/"/g, '""')}"`;

  const rows = orders.map((o) =>
    [
      o.trackingId,
      o.orderRef,
      o.createdAt,
      o.address.fullName,
      o.address.phone,
      o.address.email,
      o.address.addressLine1,
      o.address.landmark,
      o.address.city,
      o.address.state,
      o.address.pincode,
      o.address.addressType,
      o.pack.name,
      o.quantity,
      o.shippingMethod?.label ?? 'Standard',
      o.shipping,
      o.promoCode ?? '',
      o.discount,
      o.total,
      o.paymentMethod,
      o.utrNumber,
      o.paymentScreenshotName ?? '',
      o.paymentStatus,
      o.currentStage,
      o.address.notes,
    ]
      .map(escape)
      .join(',')
  );

  const csv = [headers.map(escape).join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `juzfit-orders-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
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
