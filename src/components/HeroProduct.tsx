import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  ShieldCheck,
  Star,
  Truck,
  QrCode,
  PackageSearch,
  Sparkles,
  Leaf,
  Maximize2,
  X,
} from 'lucide-react';
import { PACK_OPTIONS, SITE_CONFIG } from '../config/siteConfig';
import { PackOption } from '../types/order';
import { formatINR } from '../utils/orderUtils';
import { SmartImage } from './SmartImage';

interface HeroProductProps {
  selectedPack: PackOption;
  onSelectPack: (pack: PackOption) => void;
  onOrderNow: () => void;
  onTrackClick: () => void;
}

export const HeroProduct: React.FC<HeroProductProps> = ({
  selectedPack,
  onSelectPack,
  onOrderNow,
  onTrackClick,
}) => {
  const gallery = SITE_CONFIG.images.gallery;
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeImage = gallery[activeIndex];
  const savings = selectedPack.mrp - selectedPack.price;
  const discountPct = Math.round((savings / selectedPack.mrp) * 100);

  return (
    <section
      id="product"
      className="relative bg-radial-warm grain-overlay pt-6 pb-14 sm:pt-10 sm:pb-20 lg:py-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between mb-6 text-xs text-espresso-muted">
          <div className="flex items-center gap-2">
            <span>Home</span>
            <span>/</span>
            <span className="text-espresso font-medium">Juzfit Papaya Breast Coffee</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-sage font-medium bg-sage-light/80 px-3 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse" />
            In Stock • Ships in 1–2 Business Days
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* LEFT: Editorial Product Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 lg:sticky lg:top-24"
          >
            <div className="relative rounded-[28px] overflow-hidden bg-linen border border-espresso/10 shadow-card group">
              <div className={`aspect-[4/5] w-full ${activeImage.bgClass ?? 'bg-linen'}`}>
                <SmartImage
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fileName={activeImage.fileName}
                  folderHint="public/images/product/"
                  label={activeImage.label}
                  aspectHint={activeImage.aspectHint}
                  variant="product"
                  className="w-full h-full"
                  imgClassName={
                    activeImage.fit === 'contain'
                      ? 'object-contain object-center p-2'
                      : 'object-cover object-center'
                  }
                />
              </div>

              {/* Floating Editorial Badges */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-20">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-espresso/85 text-ivory backdrop-blur-md text-[11px] font-semibold tracking-wide">
                  <Leaf className="w-3.5 h-3.5 text-papaya-light" />
                  Single Signature Formula
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Preview image fullscreen"
                  className="pointer-events-auto p-2.5 rounded-full bg-white/85 backdrop-blur-md text-espresso hover:bg-white shadow-sm transition-transform hover:scale-105"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              {/* Bottom subtle pill */}
              <div className="absolute bottom-4 left-4 z-20 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/88 backdrop-blur-md text-espresso text-[11px] font-semibold shadow-sm border border-espresso/10">
                  <ShieldCheck className="w-3.5 h-3.5 text-sage" />
                  100% Plain Discreet Box
                </span>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="mt-4 grid grid-cols-5 gap-2.5 sm:gap-3">
              {gallery.map((item, idx) => (
                <button
                  key={item.fileName}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative aspect-[4/5] rounded-2xl overflow-hidden border-2 transition-all ${
                    idx === activeIndex
                      ? 'border-papaya shadow-md scale-[1.02]'
                      : 'border-espresso/10 opacity-75 hover:opacity-100 hover:border-espresso/30'
                  }`}
                >
                  <SmartImage
                    src={item.src}
                    alt={item.alt}
                    fileName={item.fileName}
                    folderHint="public/images/product/"
                    variant="product"
                    className={`w-full h-full ${item.bgClass ?? 'bg-linen'}`}
                    imgClassName={
                      item.fit === 'contain'
                        ? 'object-contain object-center p-0.5'
                        : 'object-cover object-center'
                    }
                  />
                  <span className="sr-only">{item.label}</span>
                  <div className="absolute bottom-1 inset-x-1 bg-espresso/70 backdrop-blur-sm text-[8px] sm:text-[9px] text-white rounded-md py-0.5 text-center truncate px-1 z-20">
                    {idx + 1}. {item.label.split(' ')[0]}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: Product Details & Pack Selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="lg:col-span-6 flex flex-col"
          >
            {/* Eyebrow & Rating */}
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-papaya">
                <Sparkles className="w-3.5 h-3.5" />
                Botanical Women’s Coffee Ritual
              </span>
              <a
                href="#reviews"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/80 border border-espresso/10 text-xs font-medium text-espresso hover:border-papaya transition-colors"
              >
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-current" />
                  ))}
                </div>
                <span className="font-semibold">{SITE_CONFIG.ratingSummary.score}</span>
                <span className="text-espresso-muted hidden sm:inline">• See Reviews</span>
              </a>
            </div>

            {/* Product H2 (Homepage H1 lives in HomeBanner) */}
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.06] tracking-tight text-espresso text-balance">
              Juzfit Papaya <span className="italic text-papaya font-medium">Breast Coffee</span>
            </h2>

            <p className="mt-3 text-base sm:text-lg text-espresso-muted leading-relaxed max-w-xl">
              An aromatic instant herbal coffee blend uniting <strong className="text-espresso font-semibold">Papaya Extract</strong>,{' '}
              <strong className="text-espresso font-semibold">Pueraria Root</strong>,{' '}
              <strong className="text-espresso font-semibold">Green Coffee</strong>,{' '}
              <strong className="text-espresso font-semibold">Ganoderma</strong> &amp;{' '}
              <strong className="text-espresso font-semibold">Ginseng</strong> — crafted to nourish your morning routine with smooth vitality.
            </p>

            {/* Live Price Display */}
            <div className="mt-6 flex flex-wrap items-baseline gap-3 pb-6 border-b border-espresso/10">
              <span className="text-3xl sm:text-4xl font-bold tracking-tight text-espresso">
                {formatINR(selectedPack.price)}
              </span>
              <span className="text-lg text-espresso-muted line-through">
                {formatINR(selectedPack.mrp)}
              </span>
              <span className="px-3 py-1 rounded-full bg-papaya-soft text-papaya-dark text-xs font-bold tracking-wide">
                SAVE {formatINR(savings)} ({discountPct}% OFF)
              </span>
              <span className="w-full text-xs text-espresso-muted mt-0.5">
                Inclusive of all taxes • Free discreet shipping across India • Extra 10% off with code{' '}
                <code className="px-1.5 py-0.5 rounded bg-espresso/5 text-espresso font-semibold">
                  JUZFIT10
                </code>
              </span>
            </div>

            {/* Pack Selector — Single Line (3 Columns on Mobile & Desktop) */}
            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <label className="text-xs font-bold uppercase tracking-[0.16em] text-espresso">
                  Choose Your Plan
                </label>
                <span className="text-[11px] text-papaya font-semibold">
                  30 Days • 7 Days Results Guarantee*
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {PACK_OPTIONS.map((pack) => {
                  const isActive = selectedPack.id === pack.id;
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
                      className={`w-full text-center p-2.5 sm:p-4 rounded-2xl border-2 transition-all relative flex flex-col items-center justify-between gap-1.5 ${
                        isActive
                          ? 'border-papaya bg-white shadow-soft ring-2 ring-papaya/15'
                          : 'border-espresso/12 bg-white/75 hover:border-espresso/30 hover:bg-white'
                      }`}
                    >
                      {pack.badge && (
                        <span
                          className={`absolute -top-2.5 left-1/2 -translate-x-1/2 px-1.5 sm:px-2.5 py-0.5 rounded-full text-[8px] sm:text-[9px] font-bold uppercase tracking-wider whitespace-nowrap shadow-sm ${
                            pack.id === 'plan-30'
                              ? 'bg-espresso text-gold'
                              : pack.id === 'plan-20'
                              ? 'bg-papaya text-white'
                              : 'bg-parchment text-espresso'
                          }`}
                        >
                          {pack.id === 'plan-30' ? '7D Guarantee*' : pack.badge}
                        </span>
                      )}

                      <div className="pt-1.5 flex flex-col items-center">
                        <div className="flex items-center gap-1">
                          <span
                            className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                              isActive
                                ? 'border-papaya bg-papaya'
                                : 'border-espresso/30'
                            }`}
                          >
                            {isActive && <Check className="w-2.5 h-2.5 text-white stroke-[3]" />}
                          </span>
                          <span className="font-bold text-xs sm:text-sm text-espresso">
                            {pack.shortLabel}
                          </span>
                        </div>
                        <span className="mt-1 px-2 py-0.5 rounded-full bg-papaya-soft text-papaya-dark text-[9px] sm:text-[10px] font-bold">
                          {sizeLabel}
                        </span>
                      </div>

                      <div className="mt-1">
                        <div className="font-bold text-base sm:text-xl text-espresso leading-none">
                          {formatINR(pack.price)}
                        </div>
                        <div className="text-[10px] text-espresso-muted line-through mt-0.5">
                          {formatINR(pack.mrp)}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-[10px] text-espresso-muted">
                Standard shipping FREE • Speed Post express delivery <strong>+₹99 extra</strong> at checkout.
              </p>
            </div>

            {/* Primary CTA Buttons */}
            <div className="mt-7 space-y-3">
              <button
                type="button"
                onClick={onOrderNow}
                className="w-full py-4 px-6 rounded-full bg-papaya hover:bg-papaya-dark text-white font-semibold text-base shadow-glow transition-all active:scale-[0.99] flex items-center justify-center gap-2.5"
              >
                <QrCode className="w-5 h-5" />
                <span>Order Now • Address, QR &amp; Tracking ID</span>
                <span className="hidden sm:inline opacity-90 font-normal">
                  — {formatINR(selectedPack.price)}
                </span>
              </button>

              <button
                type="button"
                onClick={onTrackClick}
                className="w-full py-3.5 px-6 rounded-full border border-espresso/20 bg-white/70 hover:bg-white hover:border-espresso text-espresso font-semibold text-sm transition-all flex items-center justify-center gap-2"
              >
                <PackageSearch className="w-4 h-4 text-papaya" />
                <span>Already Ordered? Track with Tracking ID</span>
              </button>
            </div>

            {/* Key Quick Highlights */}
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: Truck, title: 'Free Shipping', sub: 'Pan-India' },
                { icon: ShieldCheck, title: 'Discreet Box', sub: 'Unmarked Parcel' },
                { icon: QrCode, title: 'Instant UPI QR', sub: 'Auto Amount' },
                { icon: PackageSearch, title: 'Live Tracking', sub: 'Instant ID' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-3 rounded-2xl bg-white/65 border border-espresso/8 flex flex-col items-center text-center"
                >
                  <item.icon className="w-4 h-4 text-papaya mb-1.5" />
                  <span className="text-xs font-semibold text-espresso leading-tight">
                    {item.title}
                  </span>
                  <span className="text-[10px] text-espresso-muted mt-0.5">
                    {item.sub}
                  </span>
                </div>
              ))}
            </div>

            {/* Short Product Checklist */}
            <div className="mt-6 p-4 rounded-2xl bg-linen/80 border border-espresso/8 grid sm:grid-cols-2 gap-2.5 text-xs text-espresso/85">
              {[
                '100% Herbal & Botanical Coffee Blend',
                'Only Online Prepaid Billing (UPI / QR)',
                '30/20/10 Day Plans with Size Guide',
                'Standard Free • Speed Post (+₹99 Extra)',
              ].map((point) => (
                <div key={point} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-sage shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal for Gallery */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-espresso-deep/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close preview"
            className="absolute top-5 right-5 p-3 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className={`max-w-lg w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-white/15 ${
              activeImage.bgClass ?? 'bg-white'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <SmartImage
              src={activeImage.src}
              alt={activeImage.alt}
              fileName={activeImage.fileName}
              folderHint="public/images/product/"
              label={activeImage.label}
              aspectHint={activeImage.aspectHint}
              variant="product"
              className="w-full h-full"
              imgClassName="object-contain object-center"
            />
          </div>
        </div>
      )}
    </section>
  );
};
