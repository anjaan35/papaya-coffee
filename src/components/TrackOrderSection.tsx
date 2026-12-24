import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  PackageSearch,
  Check,
  Clock,
  MapPin,
  Copy,
  MessageCircle,
  Truck,
  AlertCircle,
} from 'lucide-react';
import { OrderRecord } from '../types/order';
import {
  buildWhatsAppOrderUrl,
  formatINR,
  getStageIndex,
  ORDER_STAGES,
} from '../utils/orderUtils';

interface TrackOrderSectionProps {
  orders: OrderRecord[];
  activeTrackingId: string;
  onSearchChange: (id: string) => void;
}

export const TrackOrderSection: React.FC<TrackOrderSectionProps> = ({
  orders,
  activeTrackingId,
  onSearchChange,
}) => {
  const [query, setQuery] = useState(activeTrackingId);
  const [foundOrder, setFoundOrder] = useState<OrderRecord | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (activeTrackingId) {
      setQuery(activeTrackingId);
      const match = orders.find(
        (o) =>
          o.trackingId.toUpperCase() === activeTrackingId.trim().toUpperCase() ||
          o.orderRef.toUpperCase() === activeTrackingId.trim().toUpperCase()
      );
      setFoundOrder(match ?? null);
      setNotFound(!match);
    } else if (orders.length > 0 && !foundOrder) {
      setFoundOrder(orders[0]);
      setQuery(orders[0].trackingId);
      setNotFound(false);
    }
  }, [activeTrackingId, orders]);

  const handleLookup = (idToFind?: string) => {
    const target = (idToFind ?? query).trim().toUpperCase();
    if (!target) return;
    onSearchChange(target);
    const match = orders.find(
      (o) =>
        o.trackingId.toUpperCase() === target ||
        o.orderRef.toUpperCase() === target
    );
    if (match) {
      setFoundOrder(match);
      setNotFound(false);
    } else {
      setFoundOrder(null);
      setNotFound(true);
    }
  };

  const handleCopy = (id: string) => {
    navigator.clipboard?.writeText(id).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const stageIndex = foundOrder ? getStageIndex(foundOrder.currentStage) : -1;

  return (
    <section
      id="track-order"
      className="py-16 sm:py-24 bg-white border-y border-espresso/8"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-papaya">
            <PackageSearch className="w-3.5 h-3.5" />
            Live Order Lookup
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-espresso">
            Track your <span className="italic text-papaya font-medium">Juzfit</span> order
          </h2>
          <p className="mt-3 text-sm sm:text-base text-espresso-muted">
            Enter your Tracking ID (e.g. <code className="font-mono text-espresso">JZF-2612-AB12</code>) or Order Ref to view dispatch, payment, and discreet delivery status.
          </p>
        </div>

        {/* Search Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleLookup();
          }}
          className="max-w-xl mx-auto flex flex-col sm:flex-row gap-2.5"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-espresso-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value.toUpperCase())}
              placeholder="Enter Tracking ID (e.g. JZF-2612-XXXX)"
              className="w-full pl-11 pr-4 py-3.5 rounded-full bg-ivory border border-espresso/20 text-sm font-mono uppercase focus:outline-none focus:border-papaya focus:ring-2 focus:ring-papaya/15"
            />
          </div>
          <button
            type="submit"
            className="px-7 py-3.5 rounded-full bg-espresso hover:bg-papaya text-ivory text-sm font-semibold transition-colors shadow-sm shrink-0"
          >
            Track Order
          </button>
        </form>

        {/* Quick Chips for Saved Orders in Browser */}
        {orders.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-espresso-muted font-medium">Your recent orders:</span>
            {orders.slice(0, 4).map((o) => (
              <button
                key={o.trackingId}
                type="button"
                onClick={() => {
                  setQuery(o.trackingId);
                  handleLookup(o.trackingId);
                }}
                className={`px-3 py-1 rounded-full font-mono text-[11px] font-semibold border transition-colors ${
                  foundOrder?.trackingId === o.trackingId
                    ? 'bg-papaya text-white border-papaya'
                    : 'bg-ivory border-espresso/15 text-espresso hover:border-papaya'
                }`}
              >
                {o.trackingId}
              </button>
            ))}
          </div>
        )}

        {/* Result Area */}
        <div className="mt-10">
          {foundOrder ? (
            <motion.div
              key={foundOrder.trackingId}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl bg-ivory border border-espresso/10 shadow-soft overflow-hidden"
            >
              {/* Top Header Strip */}
              <div className="p-5 sm:p-7 bg-espresso text-ivory flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-papaya-light font-bold">
                    Tracking ID
                  </div>
                  <div className="flex items-center gap-2.5 mt-0.5">
                    <span className="font-mono text-2xl sm:text-3xl font-bold tracking-wide">
                      {foundOrder.trackingId}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(foundOrder.trackingId)}
                      className="p-1.5 rounded-lg bg-white/10 hover:bg-papaya transition-colors"
                      aria-label="Copy tracking ID"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                  <div className="text-xs text-ivory/70 mt-1">
                    Order Ref: <span className="font-mono">{foundOrder.orderRef}</span> • Placed{' '}
                    {foundOrder.createdAt}
                  </div>
                </div>

                <div className="sm:text-right">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-papaya/25 border border-papaya/40 text-papaya-light text-xs font-bold">
                    <Truck className="w-3.5 h-3.5" />
                    Est. Delivery: {foundOrder.estimatedDelivery}
                  </div>
                  <div className="text-xs text-ivory/75 mt-2">
                    Total: <strong className="text-white">{formatINR(foundOrder.total)}</strong> •{' '}
                    {foundOrder.paymentMethod === 'COD' ? 'Cash on Delivery' : 'UPI QR'}
                  </div>
                </div>
              </div>

              {/* 5-Stage Progress Timeline */}
              <div className="p-5 sm:p-8 grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-5">
                  {ORDER_STAGES.map((stage, idx) => {
                    const completed = idx < stageIndex;
                    const current = idx === stageIndex;
                    return (
                      <div key={stage.key} className="flex items-start gap-4 relative">
                        {idx < ORDER_STAGES.length - 1 && (
                          <div
                            className={`absolute left-[15px] top-8 bottom-[-22px] w-[2px] ${
                              completed ? 'bg-sage' : 'bg-espresso/15'
                            }`}
                          />
                        )}
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 border-2 ${
                            completed
                              ? 'bg-sage border-sage text-white'
                              : current
                              ? 'bg-papaya border-papaya text-white shadow-glow'
                              : 'bg-white border-espresso/20 text-espresso/35'
                          }`}
                        >
                          {completed ? (
                            <Check className="w-4 h-4 stroke-[3]" />
                          ) : current ? (
                            <Clock className="w-4 h-4" />
                          ) : (
                            <span className="w-2 h-2 rounded-full bg-current" />
                          )}
                        </div>
                        <div className="pb-1">
                          <div
                            className={`text-sm font-bold ${
                              current
                                ? 'text-papaya'
                                : completed
                                ? 'text-espresso'
                                : 'text-espresso-muted'
                            }`}
                          >
                            {stage.title}
                            {current && (
                              <span className="ml-2 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-papaya-soft text-papaya-dark font-bold">
                                Current
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-espresso-muted mt-0.5 leading-relaxed">
                            {stage.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Shipment Card */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="p-5 rounded-2xl bg-white border border-espresso/10 space-y-3 text-xs">
                    <div className="flex items-center gap-2 font-bold text-espresso text-sm pb-2 border-b border-espresso/8">
                      <MapPin className="w-4 h-4 text-papaya" />
                      Shipping Destination
                    </div>
                    <div className="font-bold text-espresso">
                      {foundOrder.address.fullName} ({foundOrder.address.phone})
                    </div>
                    <div className="text-espresso-muted leading-relaxed">
                      {foundOrder.address.addressLine1}
                      {foundOrder.address.landmark
                        ? `, ${foundOrder.address.landmark}`
                        : ''}
                      <br />
                      {foundOrder.address.city}, {foundOrder.address.state} –{' '}
                      {foundOrder.address.pincode}
                    </div>
                    <div className="pt-2 border-t border-espresso/8 space-y-1">
                      <div className="flex justify-between">
                        <span className="text-espresso-muted">Item:</span>
                        <span className="font-semibold text-espresso">
                          {foundOrder.pack.shortLabel} × {foundOrder.quantity}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-espresso-muted">Payment:</span>
                        <span className="font-semibold text-espresso">
                          {foundOrder.paymentMethod === 'COD'
                            ? 'Cash on Delivery'
                            : 'UPI QR Payment'}
                        </span>
                      </div>
                      {foundOrder.utrNumber && (
                        <div className="flex justify-between">
                          <span className="text-espresso-muted">UTR Ref:</span>
                          <span className="font-mono font-semibold text-espresso">
                            {foundOrder.utrNumber}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <a
                    href={buildWhatsAppOrderUrl(foundOrder)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-full bg-[#25D366] text-white text-xs font-bold flex items-center justify-center gap-2 hover:brightness-95 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Need Help? Message Order on WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          ) : notFound ? (
            <div className="max-w-lg mx-auto p-6 rounded-3xl bg-ivory border border-espresso/12 text-center space-y-2">
              <AlertCircle className="w-7 h-7 text-papaya mx-auto" />
              <div className="font-semibold text-espresso text-sm">
                No local order found for “{query}”
              </div>
              <p className="text-xs text-espresso-muted leading-relaxed">
                Orders placed on this device appear instantly here. If you ordered on another
                phone or cleared your browser storage, please share your Tracking ID with our
                support team for live courier updates.
              </p>
            </div>
          ) : (
            <div className="max-w-lg mx-auto p-6 rounded-3xl bg-ivory/70 border border-dashed border-espresso/20 text-center text-xs text-espresso-muted leading-relaxed">
              Place your first order using the <strong>Order Now</strong> button to generate a live
              Tracking ID, printable receipt, and real-time progress tracker right here.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
