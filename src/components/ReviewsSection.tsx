import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ZoomIn, X, FolderOpen, ShieldCheck } from 'lucide-react';
import { REVIEW_SLOTS, SITE_CONFIG } from '../config/siteConfig';
import { ReviewSlot } from '../types/order';
import { SmartImage } from './SmartImage';

export const ReviewsSection: React.FC = () => {
  const [selectedReview, setSelectedReview] = useState<ReviewSlot | null>(null);

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-linen border-b border-espresso/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-12">
          <div className="max-w-xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-papaya">
              Customer Stories &amp; Feedback
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-espresso leading-tight">
              Real customer <span className="italic text-papaya font-medium">reviews</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-espresso-muted leading-relaxed">
              Verified delivery confirmations, discreet packaging feedback, and customer
              messages — tap any screenshot to view full size.
            </p>
          </div>

          {/* Rating Badge */}
          <div className="p-5 rounded-3xl bg-white border border-espresso/10 shadow-soft flex items-center gap-4 self-start md:self-auto">
            <div className="font-serif text-5xl font-bold text-espresso leading-none">
              {SITE_CONFIG.ratingSummary.score}
            </div>
            <div>
              <div className="flex items-center gap-0.5 text-amber-500">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <div className="text-xs font-bold text-espresso mt-1">
                {SITE_CONFIG.ratingSummary.label}
              </div>
              <div className="text-[11px] text-espresso-muted max-w-[180px] leading-snug mt-0.5">
                {SITE_CONFIG.ratingSummary.basedOn}
              </div>
            </div>
          </div>
        </div>

        {/* Review Image Slots Grid — Compact 2-col on mobile, 3-col on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
          {REVIEW_SLOTS.map((slot, idx) => (
            <motion.button
              key={slot.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04 }}
              onClick={() => setSelectedReview(slot)}
              className="group text-left rounded-2xl sm:rounded-3xl bg-white border border-espresso/10 hover:border-papaya/40 overflow-hidden shadow-sm hover:shadow-card transition-all flex flex-col"
            >
              <div className="relative aspect-[3/4] sm:aspect-[4/5] max-h-[240px] sm:max-h-[380px] lg:max-h-none w-full overflow-hidden bg-[#F7F3EE]">
                <SmartImage
                  src={slot.imagePath}
                  alt={slot.caption}
                  fileName={slot.fileName}
                  folderHint="public/images/reviews/"
                  label={`Review Screenshot #${idx + 1}`}
                  aspectHint="Any portrait screenshot"
                  variant="review"
                  className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"
                  imgClassName="object-contain object-center"
                />
                <div className="absolute top-2 right-2 sm:top-3 sm:right-3 p-1.5 sm:p-2 rounded-full bg-white/90 backdrop-blur-md text-espresso opacity-90 group-hover:opacity-100 shadow-sm z-20">
                  <ZoomIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
              </div>

              <div className="p-2.5 sm:p-4 lg:p-5 flex items-center justify-between gap-2 border-t border-espresso/8">
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <div className="flex items-center text-amber-500">
                      {[...Array(slot.rating)].map((_, i) => (
                        <Star key={i} className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current" />
                      ))}
                    </div>
                    <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-sage shrink-0" />
                  </div>
                  <div className="text-[11px] sm:text-sm font-semibold text-espresso mt-0.5 sm:mt-1 truncate">
                    {slot.customerLabel}
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-espresso-muted truncate">
                    {slot.location} • {slot.packPurchased}
                  </div>
                </div>
                <span className="hidden sm:inline-block shrink-0 text-[10px] font-mono bg-linen px-2 py-1 rounded-lg text-espresso-muted border border-espresso/10">
                  {slot.fileName}
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Helpful Owner Note */}
        <div className="mt-8 p-4 rounded-2xl bg-white/70 border border-dashed border-espresso/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-espresso-muted">
          <div className="flex items-center gap-2.5">
            <FolderOpen className="w-4 h-4 text-papaya shrink-0" />
            <span>
              <strong>All 6 unique customer screenshots loaded</strong> from{' '}
              <code className="font-mono text-espresso">public/images/reviews/</code>. Replace any file with the same name anytime to update.
            </span>
          </div>
          <span className="text-[11px] italic shrink-0">
            Individual results vary by person.
          </span>
        </div>
      </div>

      {/* Lightbox Modal for Review Screenshot */}
      {selectedReview && (
        <div
          className="fixed inset-0 z-50 bg-espresso-deep/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedReview(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedReview(null)}
            aria-label="Close review preview"
            className="absolute top-5 right-5 p-3 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="max-w-md w-full rounded-3xl overflow-hidden bg-white shadow-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[4/5] w-full bg-[#F7F3EE]">
              <SmartImage
                src={selectedReview.imagePath}
                alt={selectedReview.caption}
                fileName={selectedReview.fileName}
                folderHint="public/images/reviews/"
                label={selectedReview.caption}
                variant="review"
                className="w-full h-full"
                imgClassName="object-contain object-center"
              />
            </div>
            <div className="p-4 flex items-center justify-between text-xs text-espresso-muted border-t border-espresso/10">
              <span>
                <strong className="text-espresso">{selectedReview.customerLabel}</strong> •{' '}
                {selectedReview.location}
              </span>
              <span>{selectedReview.packPurchased}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
