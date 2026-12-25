import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import QRCode from 'qrcode';
import {
  X,
  Check,
  ChevronRight,
  ChevronLeft,
  MapPin,
  QrCode,
  PackageCheck,
  ShoppingBag,
  Copy,
  Smartphone,
  ShieldCheck,
  Printer,
  MessageCircle,
  Truck,
  Tag,
  AlertCircle,
  Banknote,
  Sparkles,
  Clock,
  Upload,
  Lock,
  Download,
} from 'lucide-react';
import { INDIAN_STATES, PACK_OPTIONS, SITE_CONFIG } from '../config/siteConfig';
import {
  AddressInfo,
  OrderRecord,
  PackOption,
  ShippingMethod,
} from '../types/order';
import {
  addBusinessDays,
  buildUpiUri,
  buildWhatsAppOrderUrl,
  formatINR,
  generateOrderRef,
  generateTrackingId,
} from '../utils/orderUtils';

interface CheckoutModalProps {
  isOpen: boolean;
  selectedPack: PackOption;
  onSelectPack: (pack: PackOption) => void;
  onClose: () => void;
  onOrderCreated: (order: OrderRecord) => void;
  onTrackOrder: (trackingId: string) => void;
}

type Step = 1 | 2 | 3 | 4;

const EMPTY_ADDRESS: AddressInfo = {
  fullName: '',
  phone: '',
  email: '',
  addressLine1: '',
  landmark: '',
  city: '',
  state: 'Maharashtra',
  pincode: '',
  addressType: 'Home',
  notes: '',
};

const UPI_APPS = [
  {
    name: 'PhonePe',
    scheme: 'phonepe' as const,
    sub: 'Instant Pay',
    className:
      'bg-[#5F259F] hover:bg-[#4c1d80] text-white border-[#5F259F]',
    badge: 'PP',
    badgeClass: 'bg-white text-[#5F259F]',
  },
  {
    name: 'Google Pay',
    scheme: 'gpay' as const,
    sub: 'GPay UPI',
    className:
      'bg-white hover:bg-blue-50 text-espresso border-blue-200 hover:border-blue-400',
    badge: 'G',
    badgeClass: 'bg-blue-600 text-white',
  },
  {
    name: 'Paytm',
    scheme: 'paytm' as const,
    sub: 'UPI / Wallet',
    className:
      'bg-[#00BAF2] hover:bg-[#009fd0] text-white border-[#00BAF2]',
    badge: 'Pt',
    badgeClass: 'bg-white text-[#002970]',
  },
  {
    name: 'BHIM / Any UPI',
    scheme: 'upi' as const,
    sub: 'Other Apps',
    className:
      'bg-espresso hover:bg-papaya text-white border-espresso hover:border-papaya',
    badge: 'UPI',
    badgeClass: 'bg-white text-espresso',
  },
];

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  selectedPack,
  onSelectPack,
  onClose,
  onOrderCreated,
  onTrackOrder,
}) => {
  const [step, setStep] = useState<Step>(1);
  const [quantity, setQuantity] = useState(1);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');

  const [address, setAddress] = useState<AddressInfo>(EMPTY_ADDRESS);
  const [addressErrors, setAddressErrors] = useState<
    Partial<Record<keyof AddressInfo, string>>
  >({});
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>(
    SITE_CONFIG.shippingMethods[0]
  );

  const [orderRef, setOrderRef] = useState(() => generateOrderRef());
  const [paymentMethod, setPaymentMethod] = useState<'UPI_QR' | 'COD'>('UPI_QR');
  const [qrMode, setQrMode] = useState<'auto' | 'custom'>('custom');
  const [customQrExists, setCustomQrExists] = useState(true);
  const hasRealUpiId =
    Boolean(SITE_CONFIG.payment.upiId) &&
    SITE_CONFIG.payment.upiId !== 'juzfit@upi';
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [utrNumber, setUtrNumber] = useState('');
  const [utrError, setUtrError] = useState('');
  const [screenshotFile, setScreenshotFile] = useState<string>('');
  const [screenshotPreview, setScreenshotPreview] = useState<string>('');
  const [screenshotError, setScreenshotError] = useState('');
  const [sessionSeconds, setSessionSeconds] = useState(600); // 10 min prepaid QR timer
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Price calculations (Matches Shopify prepaid checkout breakdown)
  const subtotal = selectedPack.price * quantity;
  const promoMeta = appliedPromo ? SITE_CONFIG.promoCodes[appliedPromo] : null;
  const discount = promoMeta ? Math.round((subtotal * promoMeta.percent) / 100) : 0;
  const shipping = shippingMethod.price;
  const codFee = paymentMethod === 'COD' ? SITE_CONFIG.payment.codFee : 0;
  const total = Math.max(1, subtotal - discount + shipping + codFee);

  const upiUri = buildUpiUri(total, orderRef);

  // Check whether merchant dropped custom QR image into public/images/payment/qr-code.png
  useEffect(() => {
    if (!isOpen) return;
    const img = new Image();
    img.onload = () => setCustomQrExists(true);
    img.onerror = () => setCustomQrExists(false);
    img.src = SITE_CONFIG.payment.customQrImagePath;
  }, [isOpen]);

  // Countdown timer on Step 3 (UPI QR payment session)
  useEffect(() => {
    if (!isOpen || step !== 3 || paymentMethod !== 'UPI_QR') return;
    setSessionSeconds(600);
    const timer = window.setInterval(() => {
      setSessionSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isOpen, step, paymentMethod]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Generate live scannable UPI QR code whenever amount or orderRef updates
  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    QRCode.toDataURL(upiUri, {
      width: 320,
      margin: 2,
      color: {
        dark: '#2D1620',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });
    return () => {
      cancelled = true;
    };
  }, [upiUri, isOpen]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleCopy = (value: string, key: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoError('Enter a promo code (e.g. JUZFIT10).');
      return;
    }
    if (SITE_CONFIG.promoCodes[code]) {
      setAppliedPromo(code);
      setPromoError('');
    } else {
      setAppliedPromo(null);
      setPromoError('Invalid code. Try JUZFIT10 for 10% off.');
    }
  };

  const handleScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setScreenshotFile(file.name);
    setScreenshotError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setScreenshotPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const validateAddress = (): boolean => {
    const errs: Partial<Record<keyof AddressInfo, string>> = {};
    if (address.fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name.';
    }
    const digits = address.phone.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(digits)) {
      errs.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (
      address.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email.trim())
    ) {
      errs.email = 'Please enter a valid email address.';
    }
    if (address.addressLine1.trim().length < 8) {
      errs.addressLine1 = 'Enter complete house/flat no., street & area.';
    }
    if (!/^\d{6}$/.test(address.pincode.trim())) {
      errs.pincode = 'Enter a valid 6-digit PIN code.';
    }
    if (address.city.trim().length < 2) {
      errs.city = 'Enter your city or town.';
    }
    setAddressErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleConfirmOrder = () => {
    if (paymentMethod === 'UPI_QR' && !screenshotFile) {
      setScreenshotError(
        'Please upload your payment screenshot before proceeding.'
      );
      return;
    }
    setScreenshotError('');
    if (
      paymentMethod === 'UPI_QR' &&
      utrNumber.trim().length > 0 &&
      utrNumber.trim().length < 6
    ) {
      setUtrError(
        'Please enter a valid UTR / Transaction Reference (6–20 characters).'
      );
      return;
    }
    setUtrError('');

    const now = new Date();
    const deliveryDays = shippingMethod.id === 'express' ? 3 : 5;
    const dispatchDays = shippingMethod.id === 'express' ? 1 : 2;

    const newOrder: OrderRecord = {
      trackingId: generateTrackingId(),
      orderRef,
      createdAt: now.toLocaleString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      estimatedDispatch: addBusinessDays(now, dispatchDays),
      estimatedDelivery: addBusinessDays(now, deliveryDays),
      pack: selectedPack,
      quantity,
      subtotal,
      promoCode: appliedPromo,
      discount,
      shippingMethod,
      shipping,
      total,
      address: {
        ...address,
        phone: address.phone.replace(/\D/g, ''),
      },
      paymentMethod,
      utrNumber: utrNumber.trim().toUpperCase(),
      paymentScreenshotName: screenshotFile || undefined,
      paymentStatus:
        paymentMethod === 'COD' ? 'COD_PENDING' : 'VERIFICATION_PENDING',
      currentStage: paymentMethod === 'COD' ? 'PACKED' : 'PAYMENT_VERIFY',
    };

    onOrderCreated(newOrder);
    setConfirmedOrder(newOrder);
    setStep(4);
  };

  const handleResetAndClose = () => {
    if (step === 4) {
      setStep(1);
      setOrderRef(generateOrderRef());
      setUtrNumber('');
      setScreenshotFile('');
      setScreenshotPreview('');
      setScreenshotError('');
      setConfirmedOrder(null);
      setQuantity(1);
    }
    onClose();
  };

  const stepLabels = [
    { num: 1, label: 'Plan', icon: ShoppingBag },
    { num: 2, label: 'Address', icon: MapPin },
    { num: 3, label: 'Online Pay', icon: QrCode },
    { num: 4, label: 'Tracking', icon: PackageCheck },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleResetAndClose}
            className="absolute inset-0 bg-espresso-deep/65 backdrop-blur-sm"
          />

          {/* Slide-Over Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="relative z-10 w-full max-w-xl bg-ivory h-full shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 sm:px-7 py-4 bg-white border-b border-espresso/10 flex items-center justify-between gap-4 shrink-0">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-papaya flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  Secure Online Prepaid Checkout
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-espresso leading-none mt-0.5">
                  {step === 1 && 'Select Your Plan'}
                  {step === 2 && 'Shipping & Billing'}
                  {step === 3 && 'Online UPI QR Payment'}
                  {step === 4 && 'Tracking ID Generated'}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close checkout"
                className="p-2.5 rounded-full border border-espresso/15 hover:bg-linen transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Step Progress Indicator */}
            <div className="px-5 sm:px-7 py-3 bg-linen/70 border-b border-espresso/8 shrink-0">
              <div className="grid grid-cols-4 gap-2">
                {stepLabels.map((s) => {
                  const done = step > s.num;
                  const active = step === s.num;
                  return (
                    <div
                      key={s.num}
                      className={`flex items-center justify-center sm:justify-start gap-1.5 py-1.5 px-2 rounded-full text-[11px] font-semibold transition-all ${
                        active
                          ? 'bg-espresso text-ivory shadow-sm'
                          : done
                          ? 'bg-sage-light text-sage'
                          : 'text-espresso-muted'
                      }`}
                    >
                      {done ? (
                        <Check className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <s.icon className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span className="truncate">{s.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-5">
              {/* STEP 1: PLAN & SUMMARY */}
              {step === 1 && (
                <>
                  <div className="p-3 rounded-2xl bg-papaya-soft/70 border border-papaya/20 text-xs text-papaya-dark font-medium flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>{SITE_CONFIG.payment.onlineOnlyNote}</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {PACK_OPTIONS.map((pack) => {
                      const active = pack.id === selectedPack.id;
                      const sizeLabel =
                        pack.id === 'plan-30'
                          ? '5–6 Inch'
                          : pack.id === 'plan-20'
                          ? '3–4 Inch'
                          : '2–3 Inch';
                      return (
                        <button
                          key={pack.id}
                          type="button"
                          onClick={() => onSelectPack(pack)}
                          className={`text-center p-2.5 sm:p-3 rounded-2xl border-2 transition-all flex flex-col items-center justify-between gap-1 relative ${
                            active
                              ? 'border-papaya bg-white shadow-soft'
                              : 'border-espresso/10 bg-white/60 hover:border-espresso/25'
                          }`}
                        >
                          {pack.badge && (
                            <span
                              className={`absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider whitespace-nowrap ${
                                pack.id === 'plan-30'
                                  ? 'bg-espresso text-gold'
                                  : 'bg-papaya text-white'
                              }`}
                            >
                              {pack.id === 'plan-30' ? '7D Guar.*' : pack.badge}
                            </span>
                          )}
                          <div className="pt-1 text-xs font-bold text-espresso">
                            {pack.shortLabel}
                          </div>
                          <span className="px-1.5 py-0.5 rounded-full bg-papaya-soft text-papaya-dark text-[9px] font-bold">
                            {sizeLabel}
                          </span>
                          <div className="mt-1">
                            <div className="text-sm font-bold text-espresso">
                              {formatINR(pack.price)}
                            </div>
                            <div className="text-[10px] text-espresso-muted line-through">
                              {formatINR(pack.mrp)}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Quantity */}
                  <div className="p-4 rounded-2xl bg-white border border-espresso/10 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-espresso">
                        Quantity
                      </div>
                      <div className="text-xs text-espresso-muted">
                        Selected plan × {quantity}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-linen rounded-full p-1">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="w-8 h-8 rounded-full bg-white text-espresso font-bold shadow-sm hover:bg-papaya hover:text-white transition-colors"
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-sm font-bold text-espresso">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                        className="w-8 h-8 rounded-full bg-white text-espresso font-bold shadow-sm hover:bg-papaya hover:text-white transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Promo Code */}
                  <div className="p-4 rounded-2xl bg-white border border-espresso/10 space-y-2.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-espresso flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-papaya" />
                      Promo Code
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Enter JUZFIT10"
                        className="flex-1 px-3.5 py-2.5 rounded-xl bg-linen/70 border border-espresso/15 text-sm uppercase focus:outline-none focus:border-papaya"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="px-4 py-2.5 rounded-xl bg-espresso text-ivory text-xs font-bold hover:bg-papaya transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                    {appliedPromo && (
                      <p className="text-xs text-sage font-medium flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        Applied {appliedPromo} — saving {formatINR(discount)}!
                      </p>
                    )}
                    {promoError && (
                      <p className="text-xs text-red-600">{promoError}</p>
                    )}
                  </div>

                  {/* Order Summary */}
                  <div className="p-5 rounded-2xl bg-espresso text-ivory space-y-2.5 text-sm">
                    <div className="flex justify-between text-ivory/80">
                      <span>
                        {selectedPack.shortLabel} × {quantity}
                      </span>
                      <span>{formatINR(subtotal)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-papaya-light">
                        <span>Promo Discount ({appliedPromo})</span>
                        <span>−{formatINR(discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-ivory/80">
                      <span>{shippingMethod.label}</span>
                      <span
                        className={
                          shipping === 0
                            ? 'text-emerald-300 font-semibold'
                            : 'text-ivory font-semibold'
                        }
                      >
                        {shipping === 0 ? 'FREE' : `+${formatINR(shipping)}`}
                      </span>
                    </div>
                    <div className="pt-2.5 border-t border-white/15 flex justify-between text-base font-bold">
                      <span>Total Payable</span>
                      <span className="text-papaya-light text-lg">
                        {formatINR(total)}
                      </span>
                    </div>
                  </div>
                </>
              )}

              {/* STEP 2: DELIVERY ADDRESS & SHIPPING METHOD */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="p-3.5 rounded-2xl bg-sage-light/70 border border-sage/20 flex items-center gap-2.5 text-xs text-espresso">
                    <ShieldCheck className="w-4 h-4 text-sage shrink-0" />
                    <span>
                      Shipped in a <strong>plain unmarked parcel</strong>. Privacy
                      protected with no product title on outer label.
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-espresso mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={address.fullName}
                        onChange={(e) =>
                          setAddress({ ...address, fullName: e.target.value })
                        }
                        placeholder="Recipient's full name"
                        className={`w-full px-4 py-3 rounded-xl bg-white border text-sm focus:outline-none focus:border-papaya ${
                          addressErrors.fullName
                            ? 'border-red-500'
                            : 'border-espresso/15'
                        }`}
                      />
                      {addressErrors.fullName && (
                        <p className="text-[11px] text-red-600 mt-1">
                          {addressErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-espresso mb-1.5">
                        Mobile / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        maxLength={10}
                        value={address.phone}
                        onChange={(e) =>
                          setAddress({
                            ...address,
                            phone: e.target.value.replace(/\D/g, ''),
                          })
                        }
                        placeholder="10-digit number"
                        className={`w-full px-4 py-3 rounded-xl bg-white border text-sm focus:outline-none focus:border-papaya ${
                          addressErrors.phone
                            ? 'border-red-500'
                            : 'border-espresso/15'
                        }`}
                      />
                      {addressErrors.phone && (
                        <p className="text-[11px] text-red-600 mt-1">
                          {addressErrors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-espresso mb-1.5">
                        Email (for tracking)
                      </label>
                      <input
                        type="email"
                        value={address.email}
                        onChange={(e) =>
                          setAddress({ ...address, email: e.target.value })
                        }
                        placeholder="Optional receipt email"
                        className={`w-full px-4 py-3 rounded-xl bg-white border text-sm focus:outline-none focus:border-papaya ${
                          addressErrors.email
                            ? 'border-red-500'
                            : 'border-espresso/15'
                        }`}
                      />
                      {addressErrors.email && (
                        <p className="text-[11px] text-red-600 mt-1">
                          {addressErrors.email}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-espresso mb-1.5">
                        House / Flat No., Building &amp; Street Address *
                      </label>
                      <textarea
                        rows={2}
                        value={address.addressLine1}
                        onChange={(e) =>
                          setAddress({ ...address, addressLine1: e.target.value })
                        }
                        placeholder="Flat 302, Shanti Residency, MG Road, Area"
                        className={`w-full px-4 py-3 rounded-xl bg-white border text-sm focus:outline-none focus:border-papaya resize-none ${
                          addressErrors.addressLine1
                            ? 'border-red-500'
                            : 'border-espresso/15'
                        }`}
                      />
                      {addressErrors.addressLine1 && (
                        <p className="text-[11px] text-red-600 mt-1">
                          {addressErrors.addressLine1}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-espresso mb-1.5">
                        Landmark (Optional)
                      </label>
                      <input
                        type="text"
                        value={address.landmark}
                        onChange={(e) =>
                          setAddress({ ...address, landmark: e.target.value })
                        }
                        placeholder="Near Metro / Mall"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-espresso/15 text-sm focus:outline-none focus:border-papaya"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-espresso mb-1.5">
                        PIN Code *
                      </label>
                      <input
                        type="text"
                        maxLength={6}
                        value={address.pincode}
                        onChange={(e) =>
                          setAddress({
                            ...address,
                            pincode: e.target.value.replace(/\D/g, ''),
                          })
                        }
                        placeholder="6-digit PIN"
                        className={`w-full px-4 py-3 rounded-xl bg-white border text-sm focus:outline-none focus:border-papaya ${
                          addressErrors.pincode
                            ? 'border-red-500'
                            : 'border-espresso/15'
                        }`}
                      />
                      {addressErrors.pincode && (
                        <p className="text-[11px] text-red-600 mt-1">
                          {addressErrors.pincode}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-espresso mb-1.5">
                        City / District *
                      </label>
                      <input
                        type="text"
                        value={address.city}
                        onChange={(e) =>
                          setAddress({ ...address, city: e.target.value })
                        }
                        placeholder="e.g. Mumbai"
                        className={`w-full px-4 py-3 rounded-xl bg-white border text-sm focus:outline-none focus:border-papaya ${
                          addressErrors.city
                            ? 'border-red-500'
                            : 'border-espresso/15'
                        }`}
                      />
                      {addressErrors.city && (
                        <p className="text-[11px] text-red-600 mt-1">
                          {addressErrors.city}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-espresso mb-1.5">
                        State *
                      </label>
                      <select
                        value={address.state}
                        onChange={(e) =>
                          setAddress({ ...address, state: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white border border-espresso/15 text-sm focus:outline-none focus:border-papaya"
                      >
                        {INDIAN_STATES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-espresso mb-2">
                        Shipping Method (Prepaid Discreet Delivery)
                      </label>
                      <div className="space-y-2">
                        {SITE_CONFIG.shippingMethods.map((method) => {
                          const active = method.id === shippingMethod.id;
                          return (
                            <button
                              key={method.id}
                              type="button"
                              onClick={() => setShippingMethod(method)}
                              className={`w-full p-3.5 rounded-xl border-2 text-left flex items-center justify-between gap-3 transition-all ${
                                active
                                  ? 'border-papaya bg-white shadow-sm'
                                  : 'border-espresso/10 bg-white/60 hover:border-espresso/25'
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <Truck
                                  className={`w-4 h-4 shrink-0 ${
                                    active ? 'text-papaya' : 'text-espresso-muted'
                                  }`}
                                />
                                <div>
                                  <div className="text-xs font-bold text-espresso">
                                    {method.label}
                                  </div>
                                  <div className="text-[11px] text-espresso-muted">
                                    {method.description} • {method.eta}
                                  </div>
                                </div>
                              </div>
                              <span
                                className={`text-xs font-bold shrink-0 ${
                                  method.price === 0
                                    ? 'text-sage'
                                    : 'text-espresso'
                                }`}
                              >
                                {method.price === 0
                                  ? 'FREE'
                                  : `+${formatINR(method.price)}`}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-espresso mb-2">
                        Address Type
                      </label>
                      <div className="grid grid-cols-2 gap-2.5">
                        {(['Home', 'Office'] as const).map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() =>
                              setAddress({ ...address, addressType: type })
                            }
                            className={`py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                              address.addressType === type
                                ? 'bg-espresso text-ivory border-espresso'
                                : 'bg-white border-espresso/15 text-espresso hover:border-papaya'
                            }`}
                          >
                            {type} Delivery
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-espresso mb-1.5">
                        Delivery Note (Optional)
                      </label>
                      <input
                        type="text"
                        value={address.notes}
                        onChange={(e) =>
                          setAddress({ ...address, notes: e.target.value })
                        }
                        placeholder="Call before delivery / Leave at security desk"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-espresso/15 text-sm focus:outline-none focus:border-papaya"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: ONLINE PREPAID UPI QR PAYMENT */}
              {step === 3 && (
                <div className="space-y-4">
                  {/* Only Online Billing Notice OR Toggle */}
                  {SITE_CONFIG.payment.enableCod ? (
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('UPI_QR')}
                        className={`p-3 rounded-2xl border-2 text-left flex items-center gap-2.5 transition-all ${
                          paymentMethod === 'UPI_QR'
                            ? 'border-papaya bg-white shadow-sm'
                            : 'border-espresso/10 bg-white/60'
                        }`}
                      >
                        <QrCode className="w-5 h-5 text-papaya shrink-0" />
                        <div>
                          <div className="text-xs font-bold text-espresso">
                            Scan UPI QR
                          </div>
                          <div className="text-[10px] text-sage font-medium">
                            Instant Prepaid
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod('COD')}
                        className={`p-3 rounded-2xl border-2 text-left flex items-center gap-2.5 transition-all ${
                          paymentMethod === 'COD'
                            ? 'border-papaya bg-white shadow-sm'
                            : 'border-espresso/10 bg-white/60'
                        }`}
                      >
                        <Banknote className="w-5 h-5 text-espresso shrink-0" />
                        <div>
                          <div className="text-xs font-bold text-espresso">
                            Cash on Delivery
                          </div>
                          <div className="text-[10px] text-espresso-muted">
                            Pay at doorstep
                          </div>
                        </div>
                      </button>
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-2xl bg-espresso text-ivory flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2">
                        <Lock className="w-4 h-4 text-papaya-light shrink-0" />
                        <span className="font-semibold">
                          Online Prepaid Billing Only
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 text-papaya-light font-mono text-[11px]">
                        <Clock className="w-3 h-3" />
                        {formatTimer(sessionSeconds)}
                      </span>
                    </div>
                  )}

                  {paymentMethod === 'UPI_QR' ? (
                    <div className="p-5 sm:p-6 rounded-3xl bg-white border border-espresso/10 shadow-soft text-center space-y-4">
                      <div className="flex items-center justify-between text-xs pb-3 border-b border-espresso/8">
                        <span className="text-espresso-muted">
                          Order Ref:{' '}
                          <strong className="font-mono text-espresso">
                            {orderRef}
                          </strong>
                        </span>
                        <span className="font-bold text-lg text-papaya">
                          {formatINR(total)}
                        </span>
                      </div>

                      {/* Optional Toggle if a real merchant UPI ID is configured */}
                      {customQrExists && hasRealUpiId && (
                        <div className="inline-flex p-1 rounded-full bg-linen text-xs font-semibold">
                          <button
                            type="button"
                            onClick={() => setQrMode('custom')}
                            className={`px-3 py-1 rounded-full transition-colors ${
                              qrMode === 'custom'
                                ? 'bg-espresso text-ivory'
                                : 'text-espresso-muted'
                            }`}
                          >
                            Merchant QR
                          </button>
                          <button
                            type="button"
                            onClick={() => setQrMode('auto')}
                            className={`px-3 py-1 rounded-full transition-colors ${
                              qrMode === 'auto'
                                ? 'bg-espresso text-ivory'
                                : 'text-espresso-muted'
                            }`}
                          >
                            Auto Amount QR
                          </button>
                        </div>
                      )}

                      {/* QR Display Frame */}
                      <div className="mx-auto w-56 h-56 sm:w-60 sm:h-60 p-3 rounded-3xl bg-white border-2 border-dashed border-papaya/40 flex items-center justify-center shadow-inner">
                        {qrMode === 'custom' && customQrExists ? (
                          <img
                            src={SITE_CONFIG.payment.customQrImagePath}
                            alt="Merchant UPI QR Code"
                            className="w-full h-full object-contain rounded-xl"
                          />
                        ) : qrDataUrl ? (
                          <img
                            src={qrDataUrl}
                            alt={`UPI QR Code for ${formatINR(total)}`}
                            className="w-full h-full object-contain rounded-xl"
                          />
                        ) : (
                          <div className="text-xs text-espresso-muted">
                            Generating QR…
                          </div>
                        )}
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-espresso">
                          Scan &amp; pay exact amount{' '}
                          <span className="text-papaya font-bold">
                            {formatINR(total)}
                          </span>
                        </p>
                        <p className="text-[11px] text-espresso-muted">
                          Or tap any app directly below to open &amp; pay instantly
                        </p>
                      </div>

                      {/* Direct Clickable UPI App Buttons right below QR */}
                      {hasRealUpiId && (
                        <div className="space-y-2 text-left">
                          <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-espresso-muted text-center">
                            Tap to Pay Directly with App
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            {UPI_APPS.map((app) => (
                              <a
                                key={app.name}
                                href={buildUpiUri(total, orderRef, app.scheme)}
                                className={`px-3 py-2.5 rounded-2xl border shadow-sm transition-all active:scale-[0.98] flex items-center gap-2.5 ${app.className}`}
                              >
                                <span
                                  className={`w-7 h-7 rounded-xl text-[10px] font-extrabold flex items-center justify-center shrink-0 ${app.badgeClass}`}
                                >
                                  {app.badge}
                                </span>
                                <span className="leading-tight min-w-0">
                                  <span className="block text-xs font-bold truncate">
                                    {app.name}
                                  </span>
                                  <span className="block text-[9px] opacity-80 truncate">
                                    Pay {formatINR(total)}
                                  </span>
                                </span>
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* UPI ID Copy Pill (only shown once real merchant UPI ID is set) */}
                      {hasRealUpiId && (
                        <div className="flex items-center justify-between gap-2 p-2.5 pl-4 rounded-full bg-linen border border-espresso/10">
                          <div className="text-left truncate">
                            <div className="text-[9px] uppercase tracking-wider text-espresso-muted font-bold">
                              Merchant UPI ID
                            </div>
                            <div className="text-xs font-mono font-semibold text-espresso truncate">
                              {SITE_CONFIG.payment.upiId}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(SITE_CONFIG.payment.upiId, 'upi')
                            }
                            className="px-3 py-1.5 rounded-full bg-white text-espresso text-[11px] font-bold border border-espresso/10 hover:bg-papaya hover:text-white transition-colors inline-flex items-center gap-1 shrink-0"
                          >
                            {copiedKey === 'upi' ? (
                              <>
                                <Check className="w-3 h-3" /> Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" /> Copy
                              </>
                            )}
                          </button>
                        </div>
                      )}

                      {/* Mobile UPI App Deep Link (when real UPI ID set) + Save QR */}
                      <div
                        className={`grid grid-cols-1 ${
                          hasRealUpiId ? 'sm:grid-cols-2' : ''
                        } gap-2`}
                      >
                        {hasRealUpiId && (
                          <a
                            href={upiUri}
                            className="w-full py-3 rounded-full bg-espresso/5 hover:bg-espresso/10 border border-espresso/15 text-espresso text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                          >
                            <Smartphone className="w-4 h-4 text-papaya" />
                            Open UPI App ({formatINR(total)})
                          </a>
                        )}
                        {(qrDataUrl || (qrMode === 'custom' && customQrExists)) && (
                          <a
                            href={
                              qrMode === 'custom' && customQrExists
                                ? SITE_CONFIG.payment.customQrImagePath
                                : qrDataUrl
                            }
                            download={`Juzfit-Payment-QR-${orderRef}.jpg`}
                            className="w-full py-3 rounded-full bg-papaya-soft hover:bg-papaya hover:text-white border border-papaya/25 text-papaya-dark text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                          >
                            <Download className="w-4 h-4" />
                            Save Payment QR Image
                          </a>
                        )}
                      </div>

                      {/* UTR + Payment Screenshot Upload */}
                      <div className="pt-3 border-t border-espresso/8 text-left space-y-3">
                        <div>
                          <label className="block text-xs font-bold text-espresso mb-1.5">
                            UTR / Transaction Reference No.
                          </label>
                          <input
                            type="text"
                            maxLength={20}
                            value={utrNumber}
                            onChange={(e) => {
                              setUtrNumber(e.target.value.toUpperCase());
                              setUtrError('');
                            }}
                            placeholder="e.g. 435912874501"
                            className="w-full px-4 py-3 rounded-xl bg-linen/60 border border-espresso/15 text-sm font-mono focus:outline-none focus:border-papaya"
                          />
                          {utrError && (
                            <p className="text-[11px] text-red-600 mt-1">
                              {utrError}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-espresso mb-1.5">
                            Upload Payment Screenshot{' '}
                            <span className="text-red-600">* (Required)</span>
                          </label>
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleScreenshotChange}
                            className="hidden"
                          />
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className={`w-full px-4 py-3 rounded-xl border-2 border-dashed text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                              screenshotError
                                ? 'border-red-500 bg-red-50 text-red-700'
                                : screenshotFile
                                ? 'border-sage bg-sage-light/60 text-sage'
                                : 'border-espresso/25 hover:border-papaya bg-linen/40 text-espresso'
                            }`}
                          >
                            {screenshotFile ? (
                              <Check className="w-4 h-4 text-sage shrink-0" />
                            ) : (
                              <Upload className="w-4 h-4 text-papaya shrink-0" />
                            )}
                            <span className="truncate">
                              {screenshotFile
                                ? `Uploaded: ${screenshotFile}`
                                : 'Tap to Upload PhonePe / GPay / Paytm Screenshot'}
                            </span>
                          </button>
                          {screenshotError && (
                            <p className="text-[11px] font-semibold text-red-600 mt-1.5 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              {screenshotError}
                            </p>
                          )}
                          {screenshotPreview && (
                            <div className="mt-2 p-2 rounded-xl bg-linen flex items-center gap-3">
                              <img
                                src={screenshotPreview}
                                alt="Payment proof preview"
                                className="w-12 h-12 rounded-lg object-cover border border-espresso/10"
                              />
                              <div className="text-[11px] text-espresso-muted min-w-0 flex-1 truncate">
                                <div className="font-semibold text-espresso truncate">
                                  {screenshotFile}
                                </div>
                                <div>Ready to confirm with Tracking ID</div>
                              </div>
                            </div>
                          )}
                        </div>

                        <p className="text-[10px] text-espresso-muted flex items-start gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0 mt-0.5 text-papaya" />
                          <span>
                            After payment, tap{' '}
                            <strong>Confirm &amp; Generate Tracking ID</strong>.
                            You can also send the payment screenshot to our
                            WhatsApp support ({SITE_CONFIG.contact.phoneDisplay})
                            on the next screen.
                          </span>
                        </p>
                      </div>
                    </div>
                  ) : null}

                  <div className="p-3 rounded-2xl bg-linen/80 border border-espresso/10 text-[11px] text-espresso-muted text-center">
                    <strong className="text-espresso">Note:</strong> QR is only for{' '}
                    <strong>UPI Payment</strong>. Order tracking works simply with your{' '}
                    <strong>Tracking ID</strong> (no QR needed to track).
                  </div>
                  <div className="p-4 rounded-2xl bg-linen/80 border border-espresso/8 text-xs text-espresso-muted flex items-start justify-between gap-3">
                    <div>
                      <div className="font-bold text-espresso mb-0.5">
                        Delivering to: {address.fullName} ({address.phone})
                      </div>
                      <div>
                        {address.addressLine1}
                        {address.landmark ? `, ${address.landmark}` : ''},{' '}
                        {address.city}, {address.state} - {address.pincode}
                      </div>
                      <div className="text-sage font-medium mt-0.5">
                        {shippingMethod.label} ({shippingMethod.eta})
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="text-papaya font-bold shrink-0 hover:underline"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: ORDER CONFIRMED & TRACKING ID GENERATED */}
              {step === 4 && confirmedOrder && (
                <div className="space-y-4">
                  {/* Success Banner */}
                  <div className="p-5 rounded-3xl bg-gradient-to-br from-espresso to-espresso-soft text-ivory text-center relative overflow-hidden">
                    <div className="w-12 h-12 rounded-full bg-sage text-white flex items-center justify-center mx-auto mb-3 shadow-lg">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-3xl font-semibold">
                      Booking Confirmed!
                    </h3>
                    <p className="text-xs text-ivory/75 mt-1">
                      Your unique Tracking ID has been generated. Send it on
                      WhatsApp to speed up payment verification &amp; dispatch.
                    </p>

                    <div className="mt-4 p-3.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
                      <div className="text-[10px] uppercase tracking-[0.22em] text-papaya-light font-bold">
                        Your Live Tracking ID
                      </div>
                      <div className="mt-1 flex items-center justify-center gap-2.5">
                        <span className="font-mono text-2xl sm:text-3xl font-bold tracking-wider text-white">
                          {confirmedOrder.trackingId}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(confirmedOrder.trackingId, 'track')
                          }
                          className="p-2 rounded-lg bg-white/15 hover:bg-papaya transition-colors"
                          aria-label="Copy Tracking ID"
                        >
                          {copiedKey === 'track' ? (
                            <Check className="w-4 h-4 text-white" />
                          ) : (
                            <Copy className="w-4 h-4 text-white" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Printable Digital Receipt & Shipping Label */}
                  <div
                    id="printable-receipt"
                    className="p-5 rounded-3xl bg-white border border-espresso/12 shadow-soft space-y-4 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2 pb-3 border-b border-dashed border-espresso/20">
                      <div>
                        <div className="font-serif text-xl font-bold text-espresso">
                          {SITE_CONFIG.brandName}
                        </div>
                        <div className="text-espresso-muted">
                          Order Ref:{' '}
                          <strong className="font-mono">
                            {confirmedOrder.orderRef}
                          </strong>
                        </div>
                        <div className="text-espresso-muted">
                          Date: {confirmedOrder.createdAt}
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-sage-light text-sage font-bold text-[10px] uppercase tracking-wider shrink-0">
                        Online Prepaid
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-linen/60">
                        <div className="text-[10px] uppercase font-bold text-espresso-muted">
                          Tracking ID
                        </div>
                        <div className="font-mono font-bold text-espresso mt-0.5">
                          {confirmedOrder.trackingId}
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-linen/60">
                        <div className="text-[10px] uppercase font-bold text-espresso-muted">
                          Est. Delivery
                        </div>
                        <div className="font-bold text-espresso mt-0.5">
                          {confirmedOrder.estimatedDelivery}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <div className="flex justify-between">
                        <span className="text-espresso-muted">
                          {confirmedOrder.pack.name} × {confirmedOrder.quantity}
                        </span>
                        <span className="font-semibold text-espresso">
                          {formatINR(confirmedOrder.subtotal)}
                        </span>
                      </div>
                      {confirmedOrder.discount > 0 && (
                        <div className="flex justify-between text-sage">
                          <span>Discount ({confirmedOrder.promoCode})</span>
                          <span>−{formatINR(confirmedOrder.discount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-espresso-muted">
                        <span>{confirmedOrder.shippingMethod.label}</span>
                        <span
                          className={
                            confirmedOrder.shipping === 0
                              ? 'text-sage font-semibold'
                              : 'text-espresso font-semibold'
                          }
                        >
                          {confirmedOrder.shipping === 0
                            ? 'FREE'
                            : `+${formatINR(confirmedOrder.shipping)}`}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm font-bold text-espresso pt-2 border-t border-espresso/10">
                        <span>Total Paid (Online Billing)</span>
                        <span className="text-papaya">
                          {formatINR(confirmedOrder.total)}
                        </span>
                      </div>
                      {confirmedOrder.utrNumber && (
                        <div className="text-[11px] text-espresso-muted">
                          Payment UTR:{' '}
                          <strong className="font-mono text-espresso">
                            {confirmedOrder.utrNumber}
                          </strong>
                        </div>
                      )}
                      {confirmedOrder.paymentScreenshotName && (
                        <div className="text-[11px] text-sage font-medium">
                          Proof Attached: {confirmedOrder.paymentScreenshotName}
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-dashed border-espresso/20">
                      <div className="text-[10px] uppercase font-bold text-espresso-muted mb-1">
                        Discreet Shipping To ({confirmedOrder.address.addressType})
                      </div>
                      <div className="font-bold text-espresso">
                        {confirmedOrder.address.fullName} •{' '}
                        {confirmedOrder.address.phone}
                      </div>
                      <div className="text-espresso-muted leading-relaxed">
                        {confirmedOrder.address.addressLine1}
                        {confirmedOrder.address.landmark
                          ? `, ${confirmedOrder.address.landmark}`
                          : ''}
                        <br />
                        {confirmedOrder.address.city},{' '}
                        {confirmedOrder.address.state} –{' '}
                        {confirmedOrder.address.pincode}
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={buildWhatsAppOrderUrl(confirmedOrder)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 rounded-full bg-[#25D366] text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:brightness-95 transition-all shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="py-3 rounded-full bg-white border border-espresso/20 text-espresso text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-linen transition-colors"
                    >
                      <Printer className="w-4 h-4" />
                      Print Receipt
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const id = confirmedOrder.trackingId;
                      handleResetAndClose();
                      onTrackOrder(id);
                    }}
                    className="w-full py-3.5 rounded-full bg-espresso text-ivory text-sm font-semibold hover:bg-papaya transition-colors"
                  >
                    View Live Order Tracking Status →
                  </button>
                </div>
              )}
            </div>

            {/* Sticky Bottom Navigation Buttons (Steps 1–3) */}
            {step < 4 && (
              <div className="px-5 sm:px-7 py-4 bg-white border-t border-espresso/10 flex items-center gap-3 shrink-0">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => (s - 1) as Step)}
                    className="px-4 py-3.5 rounded-full border border-espresso/20 text-espresso text-sm font-semibold hover:bg-linen transition-colors inline-flex items-center gap-1 shrink-0"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Back
                  </button>
                )}

                {step === 1 && (
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="flex-1 py-3.5 px-6 rounded-full bg-papaya hover:bg-papaya-dark text-white text-sm font-bold shadow-glow transition-all flex items-center justify-center gap-2"
                  >
                    <span>Continue to Address</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}

                {step === 2 && (
                  <button
                    type="button"
                    onClick={() => {
                      if (validateAddress()) setStep(3);
                    }}
                    className="flex-1 py-3.5 px-6 rounded-full bg-papaya hover:bg-papaya-dark text-white text-sm font-bold shadow-glow transition-all flex items-center justify-center gap-2"
                  >
                    <span>Proceed to Online Payment</span>
                    <QrCode className="w-4 h-4" />
                  </button>
                )}

                {step === 3 && (
                  <button
                    type="button"
                    onClick={handleConfirmOrder}
                    className="flex-1 py-3.5 px-6 rounded-full bg-sage hover:brightness-95 text-white text-sm font-bold shadow-sm transition-all flex items-center justify-center gap-2"
                  >
                    <PackageCheck className="w-4 h-4" />
                    <span>Confirm &amp; Generate Tracking ID</span>
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
