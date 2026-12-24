import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  Lock,
  LogOut,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Plus,
  Printer,
  Search,
  ShieldAlert,
  Trash2,
  Truck,
  X,
  IndianRupee,
  Clock,
  CheckCircle2,
  Zap,
  Sparkles,
} from 'lucide-react';
import { INDIAN_STATES, PACK_OPTIONS, SITE_CONFIG } from '../config/siteConfig';
import { OrderRecord, OrderStage } from '../types/order';
import {
  addBusinessDays,
  buildCustomerWhatsAppStatusUrl,
  exportOrdersToCsv,
  formatINR,
  generateOrderRef,
  generateTrackingId,
  ORDER_STAGES,
} from '../utils/orderUtils';

interface AdminPageProps {
  orders: OrderRecord[];
  onBackToStore: () => void;
  onUpdateOrder: (order: OrderRecord) => void;
  onDeleteOrder: (trackingId: string) => void;
  onCreateOrder: (order: OrderRecord) => void;
}

type FilterTab = 'ALL' | 'SPEED_POST' | OrderStage;

const SESSION_KEY = 'juzfit_admin_unlocked_v1';

async function sha256Hex(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export const AdminPage: React.FC<AdminPageProps> = ({
  orders,
  onBackToStore,
  onUpdateOrder,
  onDeleteOrder,
  onCreateOrder,
}) => {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [checkingAuth, setCheckingAuth] = useState(false);

  const [search, setSearch] = useState('');
  const [filterTab, setFilterTab] = useState<FilterTab>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [selectedPrintOrder, setSelectedPrintOrder] =
    useState<OrderRecord | null>(null);
  const [manualModalOpen, setManualModalOpen] = useState(false);

  // Manual order form state (for WhatsApp / Phone bookings)
  const [mName, setMName] = useState('');
  const [mPhone, setMPhone] = useState('');
  const [mAddress, setMAddress] = useState('');
  const [mCity, setMCity] = useState('');
  const [mState, setMState] = useState('Maharashtra');
  const [mPin, setMPin] = useState('');
  const [mPlanId, setMPlanId] = useState(PACK_OPTIONS[0].id);
  const [mQty, setMQty] = useState(1);
  const [mShipId, setMShipId] = useState<'standard' | 'express'>('standard');
  const [mUtr, setMUtr] = useState('');
  const [mError, setMError] = useState('');

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    const entered = passwordInput.trim();
    if (!entered) {
      setAuthError('Please enter your admin password.');
      return;
    }
    setCheckingAuth(true);
    setAuthError('');
    try {
      const digest = await sha256Hex(entered);
      if (digest === SITE_CONFIG.admin.passwordHash) {
        setUnlocked(true);
        setPasswordInput('');
        try {
          sessionStorage.setItem(SESSION_KEY, '1');
        } catch {
          // ignore
        }
      } else {
        setAuthError('Invalid password. Please try again.');
      }
    } catch {
      setAuthError('Unable to verify password in this browser.');
    } finally {
      setCheckingAuth(false);
    }
  };

  const handleLogout = () => {
    setUnlocked(false);
    setPasswordInput('');
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(key);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const handleAddSampleOrder = () => {
    const now = new Date();
    const sample: OrderRecord = {
      trackingId: generateTrackingId(),
      orderRef: generateOrderRef(),
      createdAt: now.toLocaleString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      estimatedDispatch: addBusinessDays(now, 1),
      estimatedDelivery: addBusinessDays(now, 3),
      pack: PACK_OPTIONS[0],
      quantity: 1,
      subtotal: PACK_OPTIONS[0].price,
      promoCode: null,
      discount: 0,
      shippingMethod: SITE_CONFIG.shippingMethods[1], // Speed Post (+₹99)
      shipping: 99,
      total: PACK_OPTIONS[0].price + 99,
      address: {
        fullName: 'Sample Order (Demo)',
        phone: '9876543210',
        email: 'demo@example.com',
        addressLine1: 'Flat 204, Green Heights, MG Road',
        landmark: 'Near Metro Station',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
        addressType: 'Home',
        notes: 'Discreet parcel — call before delivery',
      },
      paymentMethod: 'UPI_QR',
      utrNumber: '436012349876',
      paymentScreenshotName: 'upi-receipt-demo.jpg',
      paymentStatus: 'VERIFICATION_PENDING',
      currentStage: 'PAYMENT_VERIFY',
    };
    onCreateOrder(sample);
  };

  const handleCreateManualOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = mPhone.replace(/\D/g, '');
    if (mName.trim().length < 2 || digits.length !== 10 || mAddress.trim().length < 5 || mPin.length !== 6) {
      setMError('Please enter valid Name, 10-digit Phone, Address & 6-digit PIN.');
      return;
    }
    setMError('');
    const plan = PACK_OPTIONS.find((p) => p.id === mPlanId) ?? PACK_OPTIONS[0];
    const method =
      SITE_CONFIG.shippingMethods.find((m) => m.id === mShipId) ??
      SITE_CONFIG.shippingMethods[0];
    const now = new Date();
    const subtotal = plan.price * mQty;
    const order: OrderRecord = {
      trackingId: generateTrackingId(),
      orderRef: generateOrderRef(),
      createdAt: now.toLocaleString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      estimatedDispatch: addBusinessDays(now, method.id === 'express' ? 1 : 2),
      estimatedDelivery: addBusinessDays(now, method.id === 'express' ? 3 : 5),
      pack: plan,
      quantity: mQty,
      subtotal,
      promoCode: null,
      discount: 0,
      shippingMethod: method,
      shipping: method.price,
      total: subtotal + method.price,
      address: {
        fullName: mName.trim(),
        phone: digits,
        email: '',
        addressLine1: mAddress.trim(),
        landmark: '',
        city: mCity.trim() || 'India',
        state: mState,
        pincode: mPin,
        addressType: 'Home',
        notes: 'Added manually from Admin',
      },
      paymentMethod: 'UPI_QR',
      utrNumber: mUtr.trim().toUpperCase(),
      paymentStatus: mUtr.trim() ? 'CONFIRMED' : 'VERIFICATION_PENDING',
      currentStage: mUtr.trim() ? 'PACKED' : 'PAYMENT_VERIFY',
    };
    onCreateOrder(order);
    setManualModalOpen(false);
    setMName('');
    setMPhone('');
    setMAddress('');
    setMCity('');
    setMPin('');
    setMUtr('');
    setMQty(1);
  };

  // KPI Metrics
  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    const speedPostOrders = orders.filter(
      (o) => o.shipping > 0 || o.shippingMethod?.id === 'express'
    );
    const speedPostRevenue = speedPostOrders.reduce(
      (sum, o) => sum + o.shipping,
      0
    );
    const pendingVerify = orders.filter(
      (o) => o.paymentStatus === 'VERIFICATION_PENDING'
    ).length;
    const delivered = orders.filter((o) => o.currentStage === 'DELIVERED').length;
    return {
      total: orders.length,
      totalRevenue,
      speedPostCount: speedPostOrders.length,
      speedPostRevenue,
      pendingVerify,
      delivered,
    };
  }, [orders]);

  // Filtered list
  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      if (filterTab === 'SPEED_POST') {
        if (!(o.shipping > 0 || o.shippingMethod?.id === 'express')) return false;
      } else if (filterTab !== 'ALL' && o.currentStage !== filterTab) {
        return false;
      }

      if (!q) return true;
      return (
        o.trackingId.toLowerCase().includes(q) ||
        o.orderRef.toLowerCase().includes(q) ||
        o.address.fullName.toLowerCase().includes(q) ||
        o.address.phone.includes(q) ||
        o.address.city.toLowerCase().includes(q) ||
        o.address.pincode.includes(q) ||
        o.utrNumber.toLowerCase().includes(q) ||
        o.pack.name.toLowerCase().includes(q)
      );
    });
  }, [orders, search, filterTab]);

  // PIN Lock Screen
  if (!unlocked) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-ivory via-linen to-blush/50 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl border border-espresso/10 shadow-card p-7 sm:p-9">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-espresso text-ivory flex items-center justify-center">
                <Lock className="w-5 h-5 text-gold" />
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-espresso leading-none">
                  Admin Panel
                </div>
                <div className="text-[11px] text-espresso-muted">
                  {SITE_CONFIG.brandName}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onBackToStore}
              className="text-xs font-semibold text-papaya hover:underline inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Store
            </button>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-espresso mb-1.5">
                Admin Password
              </label>
              <input
                type="password"
                autoComplete="current-password"
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  setAuthError('');
                }}
                placeholder="••••••••••••"
                autoFocus
                className="w-full px-4 py-3.5 rounded-2xl bg-ivory border border-espresso/20 text-base focus:outline-none focus:border-papaya"
              />
              {authError && (
                <p className="text-xs text-red-600 mt-1.5">{authError}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={checkingAuth}
              className="w-full py-3.5 rounded-full bg-papaya hover:bg-papaya-dark disabled:opacity-60 text-white text-sm font-bold shadow-glow transition-all"
            >
              {checkingAuth ? 'Verifying…' : 'Open Orders Dashboard'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory text-espresso pb-16">
      {/* Admin Top Header */}
      <header className="sticky top-0 z-30 bg-espresso-deep text-ivory border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToStore}
              className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Store</span>
            </button>
            <div className="truncate">
              <div className="font-serif text-xl sm:text-2xl font-bold leading-none truncate">
                {SITE_CONFIG.brandShort} Orders Admin
              </div>
              <div className="text-[10px] text-ivory/65 hidden sm:block">
                Tap buttons to mark Payment, Packed, Shipped &amp; Delivered • Tracking ID Only (No Tracking QR)
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setManualModalOpen(true)}
              className="px-3 sm:px-4 py-2 rounded-full bg-papaya hover:bg-papaya-light text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Add Order</span>
            </button>
            <button
              type="button"
              onClick={() => exportOrdersToCsv(orders)}
              disabled={orders.length === 0}
              className="px-3 sm:px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              title="Lock Admin"
              className="p-2 rounded-full bg-white/10 hover:bg-red-500/80 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Storage Honesty Notice */}
        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80 text-xs text-amber-950 flex items-start gap-2.5">
          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Local Browser Storage Mode:</strong> Orders placed on this device
            appear instantly here. To collect customer orders from <em>all phones across India</em>{' '}
            into one live database, connect a free backend (e.g. Supabase / Firebase). You can also click{' '}
            <strong>Add Order</strong> to record incoming WhatsApp/UPI bookings directly.
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-4 sm:p-5 rounded-3xl bg-white border border-espresso/10 shadow-sm">
            <div className="flex items-center justify-between text-xs text-espresso-muted font-semibold">
              <span>Total Orders</span>
              <Package className="w-4 h-4 text-papaya" />
            </div>
            <div className="font-serif text-3xl sm:text-4xl font-bold text-espresso mt-1.5">
              {stats.total}
            </div>
            <div className="text-[11px] text-sage font-medium mt-1">
              {stats.delivered} delivered
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-3xl bg-white border border-espresso/10 shadow-sm">
            <div className="flex items-center justify-between text-xs text-espresso-muted font-semibold">
              <span>Total Revenue</span>
              <IndianRupee className="w-4 h-4 text-papaya" />
            </div>
            <div className="font-serif text-3xl sm:text-4xl font-bold text-espresso mt-1.5">
              {formatINR(stats.totalRevenue)}
            </div>
            <div className="text-[11px] text-espresso-muted mt-1">
              Online Prepaid UPI
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-3xl bg-white border border-espresso/10 shadow-sm">
            <div className="flex items-center justify-between text-xs text-espresso-muted font-semibold">
              <span>Speed Post (+₹99)</span>
              <Zap className="w-4 h-4 text-gold" />
            </div>
            <div className="font-serif text-3xl sm:text-4xl font-bold text-espresso mt-1.5">
              {stats.speedPostCount}
            </div>
            <div className="text-[11px] text-espresso-muted mt-1">
              Extra fee: {formatINR(stats.speedPostRevenue)}
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-3xl bg-white border border-espresso/10 shadow-sm">
            <div className="flex items-center justify-between text-xs text-espresso-muted font-semibold">
              <span>Pending Verify</span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <div className="font-serif text-3xl sm:text-4xl font-bold text-espresso mt-1.5">
              {stats.pendingVerify}
            </div>
            <div className="text-[11px] text-amber-700 font-medium mt-1">
              Awaiting UTR check
            </div>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="p-4 rounded-3xl bg-white border border-espresso/10 shadow-sm space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-espresso-muted absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Tracking ID, name, phone, city, PIN, UTR or plan…"
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-ivory border border-espresso/15 text-sm focus:outline-none focus:border-papaya"
              />
            </div>
            {orders.length === 0 && (
              <button
                type="button"
                onClick={handleAddSampleOrder}
                className="px-4 py-2.5 rounded-full bg-papaya-soft text-papaya-dark text-xs font-bold hover:bg-papaya hover:text-white transition-colors inline-flex items-center justify-center gap-1.5 shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Add Sample Order
              </button>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {(
              [
                { key: 'ALL', label: `All (${orders.length})` },
                { key: 'SPEED_POST', label: `Speed Post +₹99 (${stats.speedPostCount})` },
                { key: 'PAYMENT_VERIFY', label: 'Payment Verify' },
                { key: 'PACKED', label: 'Packed' },
                { key: 'IN_TRANSIT', label: 'In Transit' },
                { key: 'DELIVERED', label: 'Delivered' },
              ] as { key: FilterTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilterTab(tab.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors ${
                  filterTab === tab.key
                    ? 'bg-espresso text-ivory border-espresso'
                    : 'bg-ivory text-espresso-muted border-espresso/12 hover:border-papaya hover:text-espresso'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="p-10 rounded-3xl bg-white border border-dashed border-espresso/20 text-center space-y-3">
            <Package className="w-9 h-9 text-espresso/30 mx-auto" />
            <div className="font-serif text-2xl font-semibold text-espresso">
              No matching orders yet
            </div>
            <p className="text-xs text-espresso-muted max-w-md mx-auto">
              Place a test order from the storefront, add a WhatsApp order manually,
              or load a sample demo order to preview the full admin workflow.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setManualModalOpen(true)}
                className="px-5 py-2.5 rounded-full bg-papaya text-white text-xs font-bold"
              >
                + Add Manual Order
              </button>
              <button
                type="button"
                onClick={handleAddSampleOrder}
                className="px-5 py-2.5 rounded-full bg-linen text-espresso text-xs font-bold border border-espresso/15"
              >
                Load Sample Order
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const isSpeedPost =
                order.shipping > 0 || order.shippingMethod?.id === 'express';
              const isVerified = order.paymentStatus === 'CONFIRMED';

              return (
                <div
                  key={order.trackingId}
                  className="rounded-3xl bg-white border border-espresso/10 shadow-sm hover:shadow-soft transition-all overflow-hidden"
                >
                  {/* Card Top Header */}
                  <div className="px-4 sm:px-6 py-3.5 bg-linen/70 border-b border-espresso/8 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(order.trackingId, `id-${order.trackingId}`)
                        }
                        className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-espresso bg-white px-3 py-1 rounded-full border border-espresso/15 hover:border-papaya"
                      >
                        <span>{order.trackingId}</span>
                        {copiedId === `id-${order.trackingId}` ? (
                          <Check className="w-3.5 h-3.5 text-sage" />
                        ) : (
                          <Copy className="w-3 h-3 text-espresso-muted" />
                        )}
                      </button>

                      <span className="text-[11px] text-espresso-muted">
                        Ref: <strong className="font-mono">{order.orderRef}</strong> •{' '}
                        {order.createdAt}
                      </span>

                      {isSpeedPost ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-bold">
                          <Zap className="w-3 h-3" />
                          Speed Post (+₹{order.shipping || 99})
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sage-light text-sage text-[10px] font-bold">
                          <Truck className="w-3 h-3" />
                          Standard FREE
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-papaya">
                        {formatINR(order.total)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateOrder({
                            ...order,
                            paymentStatus: isVerified
                              ? 'VERIFICATION_PENDING'
                              : 'CONFIRMED',
                            currentStage:
                              !isVerified && order.currentStage === 'PAYMENT_VERIFY'
                                ? 'PACKED'
                                : order.currentStage,
                          })
                        }
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                          isVerified
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                            : 'bg-amber-50 text-amber-800 border-amber-300 hover:bg-emerald-50 hover:text-emerald-800'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {isVerified ? 'Payment Verified' : 'Mark Verified'}
                      </button>
                    </div>
                  </div>

                  {/* Card Body Grid */}
                  <div className="p-4 sm:p-6 grid lg:grid-cols-12 gap-5 items-start">
                    {/* Customer & Address */}
                    <div className="lg:col-span-5 space-y-1.5 text-xs">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-espresso-muted">
                        <MapPin className="w-3.5 h-3.5 text-papaya" />
                        Discreet Shipping Address ({order.address.addressType})
                      </div>
                      <div className="text-sm font-bold text-espresso">
                        {order.address.fullName}
                      </div>
                      <div className="font-mono font-semibold text-papaya">
                        +91 {order.address.phone}
                        {order.address.email && (
                          <span className="text-espresso-muted font-sans font-normal">
                            {' '}
                            • {order.address.email}
                          </span>
                        )}
                      </div>
                      <p className="text-espresso-muted leading-relaxed">
                        {order.address.addressLine1}
                        {order.address.landmark
                          ? `, ${order.address.landmark}`
                          : ''}
                        <br />
                        <strong className="text-espresso">
                          {order.address.city}, {order.address.state} –{' '}
                          {order.address.pincode}
                        </strong>
                      </p>
                      {order.address.notes && (
                        <p className="text-[11px] italic text-espresso-muted bg-linen/70 px-2.5 py-1 rounded-lg inline-block">
                          Note: {order.address.notes}
                        </p>
                      )}
                    </div>

                    {/* Plan & Payment Info */}
                    <div className="lg:col-span-4 space-y-2 text-xs bg-ivory p-3.5 rounded-2xl border border-espresso/8">
                      <div className="flex justify-between gap-2">
                        <span className="text-espresso-muted">Plan &amp; Size:</span>
                        <span className="font-bold text-espresso text-right">
                          {order.pack.name} × {order.quantity}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-espresso-muted">Subtotal:</span>
                        <span className="font-semibold text-espresso">
                          {formatINR(order.subtotal)}
                        </span>
                      </div>
                      {order.discount > 0 && (
                        <div className="flex justify-between gap-2 text-sage">
                          <span>Promo ({order.promoCode}):</span>
                          <span>−{formatINR(order.discount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between gap-2">
                        <span className="text-espresso-muted">Shipping:</span>
                        <span className="font-semibold text-espresso">
                          {order.shipping === 0
                            ? 'FREE'
                            : `+${formatINR(order.shipping)}`}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2 pt-1.5 border-t border-espresso/10">
                        <span className="text-espresso-muted">Payment UTR:</span>
                        <span className="font-mono font-bold text-espresso">
                          {order.utrNumber || 'Not entered'}
                        </span>
                      </div>
                      {order.paymentScreenshotName && (
                        <div className="flex justify-between gap-2">
                          <span className="text-espresso-muted">Screenshot:</span>
                          <span className="font-medium text-sage truncate max-w-[160px]">
                            {order.paymentScreenshotName}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* One-Click Tracking Steps (No Dropdown Confusion!) */}
                    <div className="lg:col-span-3 space-y-2.5">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-espresso-muted mb-1.5">
                          Tap Step to Mark Complete
                        </div>
                        <div className="flex flex-col gap-1.5">
                          {(
                            [
                              { key: 'PLACED', short: 'Order Placed' },
                              { key: 'PAYMENT_VERIFY', short: 'Payment Received' },
                              { key: 'PACKED', short: 'Packed' },
                              { key: 'IN_TRANSIT', short: 'Shipped / On Way' },
                              { key: 'DELIVERED', short: 'Delivered' },
                            ] as { key: OrderStage; short: string }[]
                          ).map((st, idx, arr) => {
                            const currentIdx = arr.findIndex(
                              (x) => x.key === order.currentStage
                            );
                            const isDone = idx <= currentIdx;
                            const isCurrent = idx === currentIdx;
                            return (
                              <button
                                key={st.key}
                                type="button"
                                onClick={() =>
                                  onUpdateOrder({
                                    ...order,
                                    currentStage: st.key,
                                    paymentStatus:
                                      idx >= 1
                                        ? 'CONFIRMED'
                                        : 'VERIFICATION_PENDING',
                                  })
                                }
                                className={`w-full px-3 py-2 rounded-xl border text-left text-xs font-bold flex items-center justify-between transition-all ${
                                  isCurrent
                                    ? 'bg-papaya text-white border-papaya shadow-sm'
                                    : isDone
                                    ? 'bg-sage-light text-sage border-sage/30'
                                    : 'bg-white text-espresso-muted border-espresso/15 hover:border-papaya hover:text-espresso'
                                }`}
                              >
                                <span className="flex items-center gap-2">
                                  <span
                                    className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] shrink-0 ${
                                      isCurrent
                                        ? 'bg-white text-papaya'
                                        : isDone
                                        ? 'bg-sage text-white'
                                        : 'border border-espresso/30'
                                    }`}
                                  >
                                    {isDone ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : ''}
                                  </span>
                                  {st.short}
                                </span>
                                {isCurrent && (
                                  <span className="text-[9px] uppercase tracking-wider opacity-90">
                                    Active
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Big Single Next-Step Button */}
                        {order.currentStage !== 'DELIVERED' ? (
                          (() => {
                            const orderSeq: { key: OrderStage; label: string }[] = [
                              { key: 'PLACED', label: 'Order Placed' },
                              { key: 'PAYMENT_VERIFY', label: 'Payment Received' },
                              { key: 'PACKED', label: 'Packed' },
                              { key: 'IN_TRANSIT', label: 'Shipped' },
                              { key: 'DELIVERED', label: 'Delivered' },
                            ];
                            const curIdx = orderSeq.findIndex(
                              (x) => x.key === order.currentStage
                            );
                            const next = orderSeq[Math.min(curIdx + 1, orderSeq.length - 1)];
                            return (
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateOrder({
                                    ...order,
                                    currentStage: next.key,
                                    paymentStatus: 'CONFIRMED',
                                  })
                                }
                                className="mt-2 w-full py-2.5 rounded-xl bg-sage hover:brightness-95 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-all"
                              >
                                <CheckCircle2 className="w-4 h-4" />
                                Mark “{next.label}” Done
                              </button>
                            );
                          })()
                        ) : (
                          <div className="mt-2 w-full py-2 rounded-xl bg-sage-light text-sage text-xs font-bold text-center">
                            Order Completed
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={buildCustomerWhatsAppStatusUrl(order)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2 rounded-xl bg-[#25D366] text-white text-[11px] font-bold flex items-center justify-center gap-1 hover:brightness-95"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          WhatsApp
                        </a>
                        <a
                          href={`tel:+91${order.address.phone}`}
                          className="py-2 rounded-xl bg-espresso text-ivory text-[11px] font-bold flex items-center justify-center gap-1 hover:bg-papaya"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          Call
                        </a>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedPrintOrder(order)}
                          className="py-2 rounded-xl bg-white border border-espresso/15 text-espresso text-[11px] font-semibold flex items-center justify-center gap-1 hover:bg-linen"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          Label
                        </button>
                        {confirmDeleteId === order.trackingId ? (
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteOrder(order.trackingId);
                              setConfirmDeleteId(null);
                            }}
                            className="py-2 rounded-xl bg-red-600 text-white text-[11px] font-bold"
                          >
                            Confirm Del
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(order.trackingId)}
                            className="py-2 rounded-xl bg-white border border-red-200 text-red-600 text-[11px] font-semibold flex items-center justify-center gap-1 hover:bg-red-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Printable Shipping Label Modal */}
      {selectedPrintOrder && (
        <div
          className="fixed inset-0 z-50 bg-espresso-deep/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPrintOrder(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-bold text-espresso">
                Discreet Parcel Label
              </h3>
              <button
                type="button"
                onClick={() => setSelectedPrintOrder(null)}
                className="p-2 rounded-full border border-espresso/15"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              id="printable-receipt"
              className="p-5 rounded-2xl border-2 border-dashed border-espresso/40 space-y-3 text-xs"
            >
              <div className="flex items-center justify-between pb-2 border-b border-espresso/20">
                <div>
                  <div className="font-bold text-sm uppercase tracking-wider">
                    JZF WELLNESS PARCEL
                  </div>
                  <div className="text-[10px] text-gray-500">
                    Discreet • Prepaid Online Order
                  </div>
                </div>
                <div className="text-right font-mono font-bold text-sm">
                  {selectedPrintOrder.trackingId}
                </div>
              </div>

              <div>
                <div className="text-[10px] uppercase font-bold text-gray-500">
                  DELIVER TO:
                </div>
                <div className="font-bold text-sm mt-0.5">
                  {selectedPrintOrder.address.fullName}
                </div>
                <div className="font-mono font-semibold">
                  Ph: +91 {selectedPrintOrder.address.phone}
                </div>
                <p className="mt-1 leading-relaxed">
                  {selectedPrintOrder.address.addressLine1}
                  {selectedPrintOrder.address.landmark
                    ? `, ${selectedPrintOrder.address.landmark}`
                    : ''}
                  <br />
                  {selectedPrintOrder.address.city},{' '}
                  {selectedPrintOrder.address.state} –{' '}
                  <strong>{selectedPrintOrder.address.pincode}</strong>
                </p>
              </div>

              <div className="pt-2 border-t border-espresso/20 flex items-center justify-between text-[11px]">
                <span>
                  Mode:{' '}
                  <strong>
                    {selectedPrintOrder.shipping > 0
                      ? 'SPEED POST (+₹99)'
                      : 'STANDARD'}
                  </strong>
                </span>
                <span>
                  Ref: <strong>{selectedPrintOrder.orderRef}</strong>
                </span>
              </div>
              <div className="text-[10px] text-gray-500">
                From: Support +91 {SITE_CONFIG.contact.phoneDisplay}
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="w-full py-3 rounded-full bg-espresso text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-papaya"
            >
              <Printer className="w-4 h-4" />
              Print Shipping Label
            </button>
          </div>
        </div>
      )}

      {/* Manual Order Modal */}
      {manualModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-espresso-deep/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setManualModalOpen(false)}
        >
          <div
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-ivory rounded-3xl p-6 shadow-2xl border border-espresso/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-2xl font-bold text-espresso">
                Add Manual / WhatsApp Order
              </h3>
              <button
                type="button"
                onClick={() => setManualModalOpen(false)}
                className="p-2 rounded-full border border-espresso/15"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateManualOrder} className="space-y-3 text-xs">
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  required
                  value={mName}
                  onChange={(e) => setMName(e.target.value)}
                  placeholder="Customer Name *"
                  className="px-3.5 py-2.5 rounded-xl bg-white border border-espresso/15"
                />
                <input
                  required
                  maxLength={10}
                  value={mPhone}
                  onChange={(e) => setMPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder="10-digit Mobile *"
                  className="px-3.5 py-2.5 rounded-xl bg-white border border-espresso/15"
                />
              </div>

              <textarea
                required
                rows={2}
                value={mAddress}
                onChange={(e) => setMAddress(e.target.value)}
                placeholder="Complete Shipping Address *"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-espresso/15 resize-none"
              />

              <div className="grid grid-cols-3 gap-2">
                <input
                  value={mCity}
                  onChange={(e) => setMCity(e.target.value)}
                  placeholder="City"
                  className="px-3 py-2.5 rounded-xl bg-white border border-espresso/15"
                />
                <select
                  value={mState}
                  onChange={(e) => setMState(e.target.value)}
                  className="px-2 py-2.5 rounded-xl bg-white border border-espresso/15"
                >
                  {INDIAN_STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <input
                  required
                  maxLength={6}
                  value={mPin}
                  onChange={(e) => setMPin(e.target.value.replace(/\D/g, ''))}
                  placeholder="PIN *"
                  className="px-3 py-2.5 rounded-xl bg-white border border-espresso/15"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={mPlanId}
                  onChange={(e) => setMPlanId(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-white border border-espresso/15"
                >
                  {PACK_OPTIONS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — ₹{p.price}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={mQty}
                  onChange={(e) => setMQty(Math.max(1, Number(e.target.value)))}
                  className="px-3 py-2.5 rounded-xl bg-white border border-espresso/15"
                  placeholder="Qty"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={mShipId}
                  onChange={(e) =>
                    setMShipId(e.target.value as 'standard' | 'express')
                  }
                  className="px-3 py-2.5 rounded-xl bg-white border border-espresso/15"
                >
                  <option value="standard">Standard (FREE)</option>
                  <option value="express">Speed Post (+₹99)</option>
                </select>
                <input
                  value={mUtr}
                  onChange={(e) => setMUtr(e.target.value.toUpperCase())}
                  placeholder="UTR Ref (optional)"
                  className="px-3 py-2.5 rounded-xl bg-white border border-espresso/15 font-mono"
                />
              </div>

              {mError && <p className="text-red-600">{mError}</p>}

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-papaya text-white font-bold text-sm hover:bg-papaya-dark"
              >
                Create Order &amp; Generate Tracking ID
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
