import React, { useState, useEffect } from 'react';
import { Menu, X, PackageSearch, ShoppingBag, Sparkles, ShieldCheck, Truck } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_CONFIG } from '../config/siteConfig';

interface HeaderProps {
  orderCount: number;
  onOrderClick: () => void;
  onTrackClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#product' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Ingredients', href: '#ingredients' },
  { label: 'How to Use', href: '#ritual' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

export const Header: React.FC<HeaderProps> = ({
  orderCount,
  onOrderClick,
  onTrackClick,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const announcements = [
    ...(SITE_CONFIG.festive.enabled
      ? [{ icon: Sparkles, text: 'Merry Christmas & Happy New Year • Special Offer Live!' }]
      : []),
    { icon: Sparkles, text: '30 Days Plan • 7 Days Results Guarantee*' },
    { icon: Truck, text: 'Standard Free Shipping • Speed Post +₹99 Extra' },
    { icon: ShieldCheck, text: '100% Plain & Discreet Outer Packaging' },
    { icon: PackageSearch, text: 'Instant UPI QR Payment & Live Tracking ID' },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-espresso-deep text-ivory text-[11px] sm:text-xs py-2 overflow-hidden border-b border-white/10">
        <div className="animate-marquee flex items-center gap-10">
          {[...announcements, ...announcements].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-2 whitespace-nowrap tracking-wide font-medium text-ivory/90"
            >
              <item.icon className="w-3.5 h-3.5 text-papaya-light shrink-0" />
              {item.text}
            </span>
          ))}
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-ivory/92 backdrop-blur-md shadow-[0_8px_30px_-18px_rgba(35,23,18,0.22)] border-b border-espresso/10'
            : 'bg-ivory/80 backdrop-blur-sm border-b border-espresso/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4">
          {/* Brand Wordmark (with temporary Christmas & New Year festive cap) */}
          <a href="#home" className="flex items-center gap-2.5 shrink-0 group">
            <div className="relative">
              {SITE_CONFIG.festive.enabled && (
                <svg
                  viewBox="0 0 32 22"
                  aria-hidden="true"
                  className="w-7 h-5 absolute -top-3 -left-2 -rotate-12 pointer-events-none drop-shadow-sm z-10"
                >
                  <path
                    d="M4 17 C6 6, 18 2, 26 10 L28 17 Z"
                    fill="#D12B4A"
                  />
                  <rect x="2" y="15" width="24" height="5" rx="2.5" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="0.6" />
                  <circle cx="28" cy="11" r="3" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="0.6" />
                </svg>
              )}
              <div className="w-9 h-9 rounded-full bg-espresso text-ivory flex items-center justify-center font-serif text-lg font-bold tracking-tight group-hover:bg-papaya transition-colors">
                J
              </div>
            </div>
            <div className="leading-none">
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.12em] text-espresso">
                  {SITE_CONFIG.brandShort}
                </span>
                {SITE_CONFIG.festive.enabled && (
                  <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-full bg-gradient-to-r from-[#C82342] to-papaya text-white text-[8px] font-bold uppercase tracking-wider">
                    Xmas • NY
                  </span>
                )}
              </div>
              <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-espresso-muted font-medium mt-0.5">
                Papaya Breast Coffee
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-espresso/80">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-papaya transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-papaya hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onTrackClick}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-espresso border border-espresso/15 hover:border-papaya hover:text-papaya transition-colors relative bg-white/60"
            >
              <PackageSearch className="w-3.5 h-3.5" />
              <span>Track Order</span>
              {orderCount > 0 && (
                <span className="ml-0.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-papaya text-white text-[10px] font-bold">
                  {orderCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOrderClick}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-espresso text-ivory text-xs sm:text-sm font-semibold hover:bg-papaya transition-all shadow-sm active:scale-[0.98]"
            >
              <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Order Now</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-full border border-espresso/15 text-espresso hover:bg-linen transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-espresso-deep/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="absolute right-0 top-0 bottom-0 w-[82%] max-w-xs bg-ivory shadow-2xl flex flex-col p-6"
            >
              <div className="flex items-center justify-between pb-5 border-b border-espresso/10">
                <div>
                  <div className="font-serif text-2xl font-bold tracking-[0.12em]">
                    {SITE_CONFIG.brandShort}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-espresso-muted">
                    Papaya Breast Coffee
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-full border border-espresso/10 hover:bg-linen"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col py-5 gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-3 rounded-xl text-base font-medium text-espresso hover:bg-linen hover:text-papaya transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="mt-auto space-y-3 pt-5 border-t border-espresso/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onTrackClick();
                  }}
                  className="w-full py-3 rounded-full border border-espresso/20 text-sm font-semibold flex items-center justify-center gap-2 hover:border-papaya hover:text-papaya transition-colors"
                >
                  <PackageSearch className="w-4 h-4" />
                  Track Your Order {orderCount > 0 ? `(${orderCount})` : ''}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOrderClick();
                  }}
                  className="w-full py-3.5 rounded-full bg-papaya text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-glow"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Order Now — QR & Tracking ID
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
