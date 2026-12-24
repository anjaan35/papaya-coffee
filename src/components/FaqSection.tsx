import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, AlertCircle } from 'lucide-react';
import { FAQS } from '../config/siteConfig';

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-24 bg-ivory">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-papaya">
            Questions &amp; Answers
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-espresso">
            Frequently Asked <span className="italic text-papaya font-medium">Questions</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-espresso-muted">
            Everything you need to know about ingredients, dosage, QR checkout, discreet shipping, and live order tracking.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isOpen
                    ? 'bg-white border-papaya/35 shadow-soft'
                    : 'bg-white/70 border-espresso/10 hover:border-espresso/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-semibold text-sm sm:text-base text-espresso leading-snug">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-papaya shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-3 text-sm text-espresso-muted leading-relaxed border-t border-espresso/5">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Responsible Wellness Advisory */}
        <div className="mt-10 p-5 rounded-2xl bg-linen border border-espresso/10 flex items-start gap-3.5 text-xs text-espresso-muted leading-relaxed">
          <AlertCircle className="w-5 h-5 text-papaya shrink-0 mt-0.5" />
          <div>
            <strong className="text-espresso block mb-0.5">
              Wellness &amp; Safety Disclaimer
            </strong>
            Juzfit Papaya Breast Coffee is a traditional herbal wellness coffee beverage, not a
            pharmaceutical medicine or clinically approved treatment. Individual experiences vary
            from person to person. It is not intended to diagnose, treat, cure, or prevent any
            disease. Consult a qualified doctor before use if you are pregnant, breastfeeding,
            under 18, caffeine-sensitive, or managing any medical or hormone-sensitive condition.
          </div>
        </div>
      </div>
    </section>
  );
};
