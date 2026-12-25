import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Lock,
  ShoppingBag,
  Award,
} from 'lucide-react';
import { PACK_OPTIONS, SITE_CONFIG } from '../config/siteConfig';
import { PackOption } from '../types/order';
import { formatINR } from '../utils/orderUtils';

interface HomeBannerProps {
  onSelectPackAndOrder: (pack: PackOption) => void;
  onOrderClick: () => void;
}

export const HomeBanner: React.FC<HomeBannerProps> = ({
  onSelectPackAndOrder,
  onOrderClick,
}) => {
  const topPlan = PACK_OPTIONS[0]; // 30 Days Plan

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-white via-[#FFF7FA] to-[#FCEAF1] border-b border-espresso/10"
    >
      {/* Subtle Clean Botanical Glows */}
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-blush/55 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-papaya/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-16 lg:pb-20 relative z-10">
        {/* Main Editorial Split */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT: Brand Story & Top 30-Day Guarantee Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            {/* Seasonal Christmas & New Year Festive Badge */}
            {SITE_CONFIG.festive.enabled && (
              <div className="mb-3 flex justify-center lg:justify-start">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#EBC0CE] shadow-sm text-[11px] font-bold text-[#B31D3D]">
                  <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0" aria-hidden="true">
                    <path d="M10 2 L4 11 H7 L3 16 H17 L13 11 H16 Z" fill="#187854" />
                    <rect x="9" y="16" width="2" height="3" fill="#6E4C3C" />
                    <circle cx="10" cy="2.2" r="1.6" fill="#D59C64" />
                  </svg>
                  <span>Merry Christmas &amp; Happy New Year</span>
                  <Sparkles className="w-3.5 h-3.5 text-gold shrink-0" />
                </div>
              </div>
            )}

            {/* Prominent Top 30 Days Guarantee Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-espresso text-ivory text-[11px] font-bold tracking-wide shadow-sm">
              <Award className="w-3.5 h-3.5 text-gold shrink-0" />
              <span>30 Days Plan • 7 Days Results Guarantee*</span>
            </div>

            <h1 className="mt-4 font-serif text-4xl sm:text-6xl lg:text-[64px] font-semibold leading-[1.03] tracking-tight text-espresso text-balance">
              Natural confidence with{' '}
              <span className="italic text-papaya font-medium">
                Papaya Breast Coffee
              </span>
            </h1>

            <p className="mt-4 text-sm sm:text-base lg:text-lg text-espresso-muted leading-relaxed max-w-xl mx-auto lg:mx-0">
              Trusted <strong className="text-espresso font-semibold">Juzfit Herbal Coffee Blend</strong> crafted with Papaya Extract,
              Pueraria Root, Green Coffee, Reishi Mushroom &amp; Ginseng. Secure
              online billing, UPI QR &amp; discreet All-India delivery.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={() => onSelectPackAndOrder(topPlan)}
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-papaya hover:bg-papaya-dark text-white font-semibold text-sm sm:text-base shadow-glow transition-all active:scale-[0.98] inline-flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Order 30 Days — {formatINR(topPlan.price)}</span>
              </button>

              <a
                href="#product"
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-white hover:bg-linen border border-espresso/15 text-espresso font-semibold text-sm sm:text-base transition-all inline-flex items-center justify-center gap-2"
              >
                <span>View Details &amp; Reviews</span>
                <ArrowRight className="w-4 h-4 text-papaya" />
              </a>
            </div>

            {/* Trust Stats Row */}
            <div className="mt-7 pt-6 border-t border-espresso/10 grid grid-cols-3 gap-3 sm:gap-6 max-w-md mx-auto lg:mx-0">
              <div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-espresso leading-none">
                  7 Days
                </div>
                <div className="text-[10px] sm:text-xs text-espresso-muted mt-1 font-medium">
                  Results Guarantee*
                </div>
              </div>
              <div className="border-x border-espresso/10 px-2">
                <div className="font-serif text-2xl sm:text-3xl font-bold text-espresso leading-none">
                  +₹99
                </div>
                <div className="text-[10px] sm:text-xs text-espresso-muted mt-1 font-medium">
                  Speed Post Option
                </div>
              </div>
              <div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-espresso leading-none flex items-center justify-center lg:justify-start gap-1">
                  {SITE_CONFIG.ratingSummary.score}
                  <Star className="w-4 h-4 text-amber-500 fill-current" />
                </div>
                <div className="text-[10px] sm:text-xs text-espresso-muted mt-1 font-medium">
                  Customer Rating
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Editorial Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="relative rounded-[28px] overflow-hidden shadow-card border border-white bg-white aspect-[4/4] sm:aspect-[5/4] lg:aspect-[1/1]">
              <img
                src="/images/product/hero.jpg"
                alt="Juzfit Papaya Breast Coffee morning ritual box, sachets, teacup and papaya"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/45 via-transparent to-transparent pointer-events-none" />

              {/* Top Floating Badges */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-espresso text-[11px] font-bold shadow-sm">
                  <Lock className="w-3 h-3 text-papaya" />
                  Online UPI QR
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-espresso/90 backdrop-blur-md text-ivory text-[11px] font-semibold shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-pink-300" />
                  Discreet Box
                </span>
              </div>

              {/* Bottom Info Strip */}
              <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:right-auto sm:max-w-[290px] p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-white shadow-lg flex items-center gap-3">
                <img
                  src="/images/product/gallery-1.jpg"
                  alt="Juzfit box packshot"
                  className="w-11 h-11 rounded-xl object-contain bg-white border border-espresso/10 shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-espresso truncate">
                    Juzfit Papaya Breast Coffee
                  </div>
                  <div className="text-[11px] text-espresso-muted flex items-center gap-1 mt-0.5">
                    <Truck className="w-3 h-3 text-papaya" />
                    Free Shipping • Speed Post +₹99
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Single-Line 3-Package Strip (1 row on BOTH mobile & desktop!) */}
        <div className="mt-10 lg:mt-14">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-papaya" />
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-espresso">
                Select Your Plan (30 / 20 / 10 Days)
              </h2>
            </div>
            <span className="text-[11px] text-espresso-muted font-medium">
              All plans include instant UPI QR &amp; Tracking ID
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            {PACK_OPTIONS.map((plan) => {
              const isTop = plan.id === 'plan-30';
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => onSelectPackAndOrder(plan)}
                  className={`relative text-left p-2.5 sm:p-5 rounded-2xl sm:rounded-3xl border-2 transition-all flex flex-col justify-between gap-2.5 ${
                    isTop
                      ? 'bg-espresso text-ivory border-espresso shadow-card'
                      : 'bg-white text-espresso border-espresso/10 hover:border-papaya shadow-sm'
                  }`}
                >
                  {plan.badge && (
                    <span
                      className={`absolute -top-2.5 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-4 px-1.5 sm:px-2.5 py-0.5 rounded-full text-[8px] sm:text-[10px] font-bold uppercase tracking-wider whitespace-nowrap shadow-sm ${
                        isTop
                          ? 'bg-gold text-espresso-deep'
                          : 'bg-papaya-soft text-papaya-dark'
                      }`}
                    >
                      {isTop ? '7D Guarantee*' : plan.badge}
                    </span>
                  )}

                  <div className="pt-1.5">
                    <div
                      className={`text-[11px] sm:text-sm font-bold leading-tight ${
                        isTop ? 'text-pink-300' : 'text-papaya'
                      }`}
                    >
                      {plan.shortLabel}
                    </div>
                    <div
                      className={`text-[9px] sm:text-xs font-medium mt-0.5 ${
                        isTop ? 'text-ivory/80' : 'text-espresso-muted'
                      }`}
                    >
                      {plan.id === 'plan-30'
                        ? '5–6 Inch'
                        : plan.id === 'plan-20'
                        ? '3–4 Inch'
                        : '2–3 Inch'}
                    </div>
                    <div className="mt-1.5 flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
                      <span className="font-serif text-xl sm:text-4xl font-bold leading-none">
                        {formatINR(plan.price)}
                      </span>
                      <span
                        className={`text-[10px] sm:text-xs line-through ${
                          isTop ? 'text-ivory/50' : 'text-espresso-muted'
                        }`}
                      >
                        {formatINR(plan.mrp)}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`w-full py-1.5 sm:py-2.5 rounded-full text-[10px] sm:text-xs font-bold text-center transition-colors ${
                      isTop
                        ? 'bg-papaya-light hover:bg-papaya text-white'
                        : 'bg-espresso text-ivory hover:bg-papaya'
                    }`}
                  >
                    Order Now
                  </div>
                </button>
              );
            })}
          </div>
          <p className="mt-2.5 text-[10px] text-espresso-muted text-center sm:text-left">
            *Herbal wellness beverage; individual results vary depending on body type and consistency.
          </p>
        </div>
      </div>
    </section>
  );
};
