import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Flame, Leaf, Coffee, ShieldCheck, Clock, Heart } from 'lucide-react';

const METRICS = [
  { label: '21 Days', sub: 'Daily Supply per Box', icon: Clock },
  { label: '14+ Herbs', sub: 'Papaya, Pueraria & Botanicals', icon: Leaf },
  { label: '1–2 Days', sub: 'Fast Discreet Dispatch', icon: ShieldCheck },
  { label: '1 Ritual', sub: 'Warm Cup Before Breakfast', icon: Coffee },
];

const PILLARS = [
  {
    icon: Heart,
    title: 'Feminine Wellness & Firmness',
    tag: 'Signature Focus',
    desc: 'Formulated with Papaya Extract and Pueraria Root isoflavones — traditional herbs selected to support women’s confidence, body nourishment, and toning routines.',
    color: 'bg-papaya-soft text-papaya-dark',
  },
  {
    icon: Coffee,
    title: 'Clean, Crash-Free Energy',
    tag: 'Morning Focus',
    desc: 'Green coffee beans paired with Ginseng and Reishi Mushroom deliver steady daytime alertness and mental clarity without harsh coffee jitters.',
    color: 'bg-parchment text-espresso',
  },
  {
    icon: Flame,
    title: 'Metabolism & Craving Balance',
    tag: 'Daily Lightness',
    desc: 'Includes Lotus Leaf and Garcinia Cambogia extracts to complement balanced eating habits, curb mid-day cravings, and keep your routine feeling light.',
    color: 'bg-sage-light text-sage',
  },
  {
    icon: Sparkles,
    title: 'Simple Instant Preparation',
    tag: '2-Minute Ritual',
    desc: 'No complicated brewing or pills. Stir ½ to 1 sachet into 200ml of hot water or warm milk for a comforting roasted coffee cup with subtle papaya notes.',
    color: 'bg-blush/50 text-espresso-soft',
  },
];

export const BenefitsSection: React.FC = () => {
  return (
    <section id="benefits" className="relative bg-linen border-y border-espresso/8">
      {/* Metric Strip */}
      <div className="border-b border-espresso/8 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {METRICS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="flex items-center gap-3.5"
            >
              <div className="w-11 h-11 rounded-2xl bg-papaya-soft/80 text-papaya flex items-center justify-center shrink-0">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-espresso leading-none">
                  {item.label}
                </div>
                <div className="text-xs text-espresso-muted mt-1">{item.sub}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Pillars Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-papaya">
            Why Women Choose Juzfit
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-espresso leading-tight">
            One thoughtfully blended cup for your{' '}
            <span className="italic text-papaya font-medium">daily ritual</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-espresso-muted leading-relaxed">
            Designed to replace your ordinary morning coffee with a botanical blend combining
            nourishing extracts, steady energy, and everyday balance.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="group p-6 sm:p-7 rounded-3xl bg-white border border-espresso/8 hover:border-papaya/35 shadow-sm hover:shadow-soft transition-all flex flex-col"
            >
              <div className="flex items-center justify-between mb-5">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105 ${pillar.color}`}
                >
                  <pillar.icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-espresso-muted">
                  0{idx + 1}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-papaya uppercase tracking-wider mb-1.5">
                {pillar.tag}
              </span>
              <h3 className="font-serif text-2xl font-semibold text-espresso leading-snug mb-2.5">
                {pillar.title}
              </h3>
              <p className="text-sm text-espresso-muted leading-relaxed">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
