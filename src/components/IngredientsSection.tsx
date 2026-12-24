import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Check, ChevronRight } from 'lucide-react';
import {
  INGREDIENTS,
  SITE_CONFIG,
  SUPPORTING_BOTANICALS,
} from '../config/siteConfig';
import { SmartImage } from './SmartImage';

export const IngredientsSection: React.FC = () => {
  const [activeId, setActiveId] = useState(INGREDIENTS[0].id);
  const active = INGREDIENTS.find((i) => i.id === activeId) ?? INGREDIENTS[0];

  return (
    <section
      id="ingredients"
      className="py-16 sm:py-24 bg-ivory relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT: Editorial Ingredients Visual */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-[28px] overflow-hidden border border-espresso/10 shadow-card">
              <div className="aspect-[4/5] w-full">
                <SmartImage
                  src={SITE_CONFIG.images.ingredientsBanner.src}
                  alt={SITE_CONFIG.images.ingredientsBanner.alt}
                  fileName={SITE_CONFIG.images.ingredientsBanner.fileName}
                  folderHint="public/images/product/"
                  label={SITE_CONFIG.images.ingredientsBanner.label}
                  aspectHint={SITE_CONFIG.images.ingredientsBanner.aspectHint}
                  variant="product"
                  className="w-full h-full"
                />
              </div>

              <div className="absolute bottom-4 inset-x-4 p-4 rounded-2xl bg-espresso/85 backdrop-blur-md text-ivory border border-white/10 z-20">
                <div className="flex items-center gap-2 text-papaya-light text-[11px] font-bold uppercase tracking-[0.18em]">
                  <Leaf className="w-3.5 h-3.5" />
                  Core Herbal Blend
                </div>
                <p className="font-serif text-xl mt-1 leading-snug">
                  Papaya Enzyme × Pueraria Root × Green Coffee
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Interactive Botanical Explorer */}
          <div className="lg:col-span-7">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-papaya">
              Transparent Formulation
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-espresso leading-tight">
              Inside every sachet of{' '}
              <span className="italic text-papaya font-medium">Juzfit</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-espresso-muted leading-relaxed max-w-2xl">
              Tap any key ingredient below to explore why it was selected for our
              signature Papaya Pueraria herbal coffee blend.
            </p>

            {/* Ingredient Selector Pills */}
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {INGREDIENTS.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between gap-2 ${
                      isActive
                        ? 'bg-espresso text-ivory border-espresso shadow-soft'
                        : 'bg-white border-espresso/10 text-espresso hover:border-papaya/50 hover:bg-linen/50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-semibold truncate">
                        {item.name}
                      </div>
                      <div
                        className={`text-[10px] truncate mt-0.5 ${
                          isActive ? 'text-ivory/70' : 'text-espresso-muted'
                        }`}
                      >
                        {item.role}
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                        isActive ? 'text-papaya-light translate-x-0.5' : 'text-espresso/30'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Ingredient Detail Panel */}
            <div className="mt-5 min-h-[210px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="p-6 sm:p-8 rounded-3xl bg-white border border-espresso/10 shadow-soft"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-white"
                      style={{ backgroundColor: active.accentColor }}
                    >
                      {active.role}
                    </span>
                    <span className="text-xs font-medium text-espresso-muted italic">
                      {active.latinOrTag}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl font-semibold text-espresso">
                    {active.name}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-espresso-muted leading-relaxed">
                    {active.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-espresso/8 flex flex-wrap gap-2.5">
                    {active.benefits.map((b) => (
                      <span
                        key={b}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-linen text-espresso text-xs font-medium"
                      >
                        <Check className="w-3.5 h-3.5 text-sage" />
                        {b}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Supporting Botanicals */}
            <div className="mt-6">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-espresso-muted mb-2.5">
                Plus Supporting Traditional Botanicals
              </div>
              <div className="flex flex-wrap gap-2">
                {SUPPORTING_BOTANICALS.map((herb) => (
                  <span
                    key={herb}
                    className="px-3 py-1 rounded-full bg-linen border border-espresso/10 text-xs font-medium text-espresso/80"
                  >
                    {herb}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
