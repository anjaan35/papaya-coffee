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
  Check,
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
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#FBF4EE] via-[#FAF0F2] to-[#F3E6DE] border-b border-espresso/8"
    >
      {/* Subtle Ambient Decorative Glows */}
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-blush/50 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-papaya/15 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20 relative z-10">
        {/* Main Editorial Split */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Brand Story & Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-papaya/25 text-[11px] font-bold uppercase tracking-[0.18em] text-papaya shadow-sm backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              Official Juzfit Wellness Store
            </span>

            <h1 className="mt-5 font-serif text-4xl sm:text-6xl lg:text-[66px] font-semibold leading-[1.03] tracking-tight text-espresso text-balance">
              Your daily ritual for{' '}
              <span className="italic text-papaya font-medium">
                feminine wellness
              </span>{' '}
              &amp; confidence
            </h1>

            <p className="mt-4 text-sm sm:text-base lg:text-lg text-espresso-muted leading-relaxed max-w-xl mx-auto lg:mx-0">
              Meet <strong className="text-espresso font-semibold">Juzfit Papaya Breast Coffee</strong> —
              our signature herbal instant coffee crafted with Papaya Extract,
              Pueraria Root, Green Coffee, Reishi Mushroom &amp; Ginseng. Delivered
              discreetly across India.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={onOrderClick}
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-papaya hover:bg-papaya-dark text-white font-semibold text-sm sm:text-base shadow-glow transition-all active:scale-[0.98] inline-flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Order Now — From ₹595</span>
              </button>

              <a
                href="#product"
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-white/85 hover:bg-white border border-espresso/15 text-espresso font-semibold text-sm sm:text-base transition-all inline-flex items-center justify-center gap-2"
              >
                <span>Explore Product</span>
                <ArrowRight className="w-4 h-4 text-papaya" />
              </a>
            </div>

            {/* Trust Stats Row */}
            <div className="mt-8 pt-6 border-t border-espresso/10 grid grid-cols-3 gap-3 sm:gap-6 max-w-md mx-auto lg:mx-0">
              <div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-espresso leading-none">
                  ₹595
                </div>
                <div className="text-[10px] sm:text-xs text-espresso-muted mt-1 font-medium">
                  Starter Plan
                </div>
              </div>
              <div className="border-x border-espresso/10 px-2">
                <div className="font-serif text-2xl sm:text-3xl font-bold text-espresso leading-none">
                  24–48h
                </div>
                <div className="text-[10px] sm:text-xs text-espresso-muted mt-1 font-medium">
                  Priority Dispatch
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

          {/* RIGHT: Editorial Hero Visual Collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 relative mx-auto w-full max-w-md lg:max-w-none"
          >
            {/* Primary Hero Frame */}
            <div className="relative rounded-[32px] overflow-hidden shadow-card border border-white/80 bg-[#F5E7E4] aspect-[4/4] sm:aspect-[5/4] lg:aspect-[1/1]">
              <img
                src="/images/product/hero.jpg"
                alt="Juzfit Papaya Breast Coffee morning ritual box, sachets, teacup and papaya"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/30 via-transparent to-transparent pointer-events-none" />

              {/* Top Floating Badge */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-espresso text-[11px] font-bold shadow-sm">
                  <Lock className="w-3 h-3 text-papaya" />
                  Online Prepaid UPI
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-espresso/85 backdrop-blur-md text-ivory text-[11px] font-semibold shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-papaya-light" />
                  Discreet Box
                </span>
              </div>

              {/* Bottom Glass Info Strip */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-[270px] p-3.5 rounded-2xl bg-white/92 backdrop-blur-md border border-white shadow-lg flex items-center gap-3">
                <img
                  src="/images/product/gallery-1.jpg"
                  alt="Juzfit box packshot"
                  className="w-12 h-12 rounded-xl object-contain bg-white border border-espresso/10 shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-espresso truncate">
                    Juzfit Papaya Coffee
                  </div>
                  <div className="text-[11px] text-espresso-muted flex items-center gap-1 mt-0.5">
                    <Truck className="w-3 h-3 text-sage" />
                    Free Pan-India Shipping
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick 3-Plan Strip right on the Homepage */}
        <div className="mt-12 lg:mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-papaya">
                Quick Select Plan
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-espresso">
                Choose your routine &amp; order in 60 seconds
              </h2>
            </div>
            <span className="text-xs text-espresso-muted font-medium">
              Includes instant UPI QR &amp; live Tracking ID
            </span>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {PACK_OPTIONS.map((plan) => (
              <div
                key={plan.id}
                className={`relative p-5 rounded-3xl border transition-all flex flex-col justify-between gap-4 ${
                  plan.id === 'plan-20'
                    ? 'bg-espresso text-ivory border-espresso shadow-card'
                    : 'bg-white/90 text-espresso border-espresso/10 hover:border-papaya/40 shadow-sm hover:shadow-soft'
                }`}
              >
                {plan.badge && (
                  <span
                    className={`absolute -top-2.5 right-5 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm ${
                      plan.id === 'plan-20'
                        ? 'bg-papaya text-white'
                        : 'bg-espresso text-gold'
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}

                <div>
                  <div
                    className={`text-xs font-bold uppercase tracking-[0.16em] ${
                      plan.id === 'plan-20' ? 'text-papaya-light' : 'text-papaya'
                    }`}
                  >
                    {plan.shortLabel} Supply
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-serif text-4xl font-bold leading-none">
                      {formatINR(plan.price)}
                    </span>
                    <span
                      className={`text-sm line-through ${
                        plan.id === 'plan-20'
                          ? 'text-ivory/50'
                          : 'text-espresso-muted'
                      }`}
                    >
                      {formatINR(plan.mrp)}
                    </span>
                  </div>
                  <div
                    className={`mt-2.5 space-y-1.5 text-xs ${
                      plan.id === 'plan-20'
                        ? 'text-ivory/80'
                        : 'text-espresso-muted'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <Check
                        className={`w-3.5 h-3.5 shrink-0 ${
                          plan.id === 'plan-20' ? 'text-papaya-light' : 'text-sage'
                        }`}
                      />
                      <span>{plan.highlights}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Check
                        className={`w-3.5 h-3.5 shrink-0 ${
                          plan.id === 'plan-20' ? 'text-papaya-light' : 'text-sage'
                        }`}
                      />
                      <span>Discreet parcel • Live Tracking ID</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackAndOrder(plan)}
                  className={`w-full py-3 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    plan.id === 'plan-20'
                      ? 'bg-papaya hover:bg-papaya-light text-white shadow-glow'
                      : 'bg-espresso hover:bg-papaya text-ivory'
                  }`}
                >
                  <span>Order {plan.shortLabel} Plan</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
