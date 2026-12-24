import React from 'react';
import { Mail, Clock, ShieldCheck, ArrowUpRight, Phone, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { PolicyKey } from './PolicyModal';

interface FooterProps {
  onOrderClick: () => void;
  onTrackClick: () => void;
  onOpenPolicy: (policy: Exclude<PolicyKey, null>) => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOrderClick,
  onTrackClick,
  onOpenPolicy,
  onOpenAdmin,
}) => {
  return (
    <footer className="bg-espresso-deep text-ivory pt-16 pb-28 sm:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-papaya text-white flex items-center justify-center font-serif text-xl font-bold">
                J
              </div>
              <div>
                <div className="font-serif text-2xl font-bold tracking-[0.12em]">
                  {SITE_CONFIG.brandShort}
                </div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/60">
                  Papaya Breast Coffee
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm text-ivory/70 leading-relaxed max-w-sm">
              Single-product herbal coffee wellness brand combining roasted coffee,
              Papaya Extract, Pueraria Root, Green Coffee, Reishi Mushroom &amp; Ginseng —
              shipped discreetly across India.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.06] border border-white/10 text-xs text-ivory/85">
              <ShieldCheck className="w-4 h-4 text-papaya-light" />
              Plain Unmarked Discreet Delivery
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-gold mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li>
                <a href="#product" className="hover:text-papaya-light transition-colors">
                  Shop Product
                </a>
              </li>
              <li>
                <a href="#ingredients" className="hover:text-papaya-light transition-colors">
                  Ingredients
                </a>
              </li>
              <li>
                <a href="#ritual" className="hover:text-papaya-light transition-colors">
                  How to Use
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-papaya-light transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onTrackClick}
                  className="hover:text-papaya-light transition-colors"
                >
                  Track Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOrderClick}
                  className="hover:text-papaya-light transition-colors inline-flex items-center gap-1"
                >
                  Order Now <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-gold mb-4">
              Policies
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('shipping')}
                  className="hover:text-papaya-light transition-colors text-left"
                >
                  Shipping Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('refund')}
                  className="hover:text-papaya-light transition-colors text-left"
                >
                  Return &amp; Refund
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('privacy')}
                  className="hover:text-papaya-light transition-colors text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('terms')}
                  className="hover:text-papaya-light transition-colors text-left"
                >
                  Terms &amp; Disclaimer
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-gold mb-4">
              Support
            </h4>
            <div className="space-y-3 text-sm text-ivory/75">
              <a
                href={`tel:+91${SITE_CONFIG.contact.phoneDisplay}`}
                className="flex items-center gap-2.5 hover:text-papaya-light transition-colors font-semibold text-ivory"
              >
                <Phone className="w-4 h-4 text-papaya-light shrink-0" />
                <span>+91 {SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
              <a
                href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-emerald-300 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contact.supportEmail}`}
                className="flex items-center gap-2.5 hover:text-papaya-light transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-papaya-light shrink-0" />
                <span>{SITE_CONFIG.contact.supportEmail}</span>
              </a>
              <div className="flex items-start gap-2.5 text-xs text-ivory/60">
                <Clock className="w-4 h-4 text-papaya-light shrink-0 mt-0.5" />
                <span>
                  {SITE_CONFIG.contact.supportHours}
                  <br />
                  Dispatch: {SITE_CONFIG.contact.dispatchTime}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/50">
          <div className="flex items-center gap-3">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.
            </p>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="text-ivory/35 hover:text-papaya-light transition-colors underline underline-offset-2"
            >
              Admin
            </button>
          </div>
          <p className="text-center sm:text-right max-w-md leading-relaxed">
            Herbal wellness beverage. Not intended to diagnose, treat, cure, or prevent any disease.
          </p>
        </div>
      </div>
    </footer>
  );
};
