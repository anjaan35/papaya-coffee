import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Droplets, Sun, Sparkles, ArrowRight } from 'lucide-react';
import { PRODUCT_SPECS, SITE_CONFIG } from '../config/siteConfig';
import { SmartImage } from './SmartImage';

interface RitualSectionProps {
  onOrderClick: () => void;
}

const STEPS = [
  {
    num: '01',
    icon: Coffee,
    title: 'Measure Your Serving',
    desc: 'Empty ½ to 1 sachet (or 1 teaspoon) of Juzfit Papaya Breast Coffee into your favourite mug.',
  },
  {
    num: '02',
    icon: Droplets,
    title: 'Pour Hot Water or Milk',
    desc: 'Add ~200ml of boiling hot water or warm milk depending on how creamy you prefer your morning cup.',
  },
  {
    num: '03',
    icon: Sun,
    title: 'Stir & Enjoy Before Breakfast',
    desc: 'Stir until smoothly dissolved and sip warm once daily before breakfast. Drink plenty of water through the day.',
  },
];

export const RitualSection: React.FC<RitualSectionProps> = ({ onOrderClick }) => {
  return (
    <section
      id="ritual"
      className="bg-espresso-deep text-ivory py-16 sm:py-24 relative overflow-hidden"
    >
      {/* Subtle ambient warmth */}
      <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-papaya/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[460px] h-[460px] rounded-full bg-gold/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Row: Ritual Steps + Image */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-papaya-light">
              <Sparkles className="w-3.5 h-3.5" />
              Daily Preparation Guide
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold leading-tight text-ivory">
              How to enjoy your{' '}
              <span className="italic text-papaya-light font-medium">morning cup</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ivory/70 max-w-xl leading-relaxed">
              Crafted to fit seamlessly into your existing routine — one warm, aromatic cup
              every morning for consistent botanical support.
            </p>

            <div className="mt-8 space-y-4">
              {STEPS.map((step, idx) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="flex items-start gap-4 sm:gap-5 p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.07] transition-colors"
                >
                  <div className="w-12 h-12 rounded-2xl bg-papaya/20 border border-papaya/30 text-papaya-light flex items-center justify-center shrink-0">
                    <step.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-bold tracking-[0.2em] text-gold">
                        STEP {step.num}
                      </span>
                      <h3 className="font-serif text-2xl font-semibold text-ivory">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-sm text-ivory/70 mt-1 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOrderClick}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-papaya hover:bg-papaya-light text-white font-semibold text-sm transition-all shadow-glow"
              >
                <span>Choose Your Plan &amp; Order</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs text-ivory/60">
                Caution: Consult a doctor if pregnant, nursing, or caffeine-sensitive.
              </span>
            </div>
          </div>

          {/* Right Editorial Ritual Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <div className="rounded-[28px] overflow-hidden border border-white/15 shadow-2xl bg-[#FDF3F6]">
              <div className="aspect-[3/4] w-full">
                <SmartImage
                  src={SITE_CONFIG.images.ritualBanner.src}
                  alt={SITE_CONFIG.images.ritualBanner.alt}
                  fileName={SITE_CONFIG.images.ritualBanner.fileName}
                  folderHint="public/images/product/"
                  label={SITE_CONFIG.images.ritualBanner.label}
                  aspectHint={SITE_CONFIG.images.ritualBanner.aspectHint}
                  variant="editorial"
                  className="w-full h-full"
                  imgClassName="object-contain object-center"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Product Specifications Table */}
        <div className="mt-16 sm:mt-20 pt-12 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold">
                Product Specifications
              </span>
              <h3 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-ivory">
                Everything inside the box
              </h3>
            </div>
            <span className="text-xs text-ivory/60 max-w-xs">
              Ships discreetly in plain unmarked packaging across India with live Tracking ID.
            </span>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {PRODUCT_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-white/10"
              >
                <div className="text-[11px] uppercase tracking-[0.16em] text-papaya-light font-semibold">
                  {spec.label}
                </div>
                <div className="mt-1.5 text-sm text-ivory/90 font-medium leading-relaxed">
                  {spec.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
