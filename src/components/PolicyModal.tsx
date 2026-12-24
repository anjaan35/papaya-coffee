import React from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export type PolicyKey = 'shipping' | 'refund' | 'privacy' | 'terms' | null;

interface PolicyModalProps {
  policy: PolicyKey;
  onClose: () => void;
}

const POLICY_CONTENT: Record<
  Exclude<PolicyKey, null>,
  { title: string; sections: { heading: string; text: string }[] }
> = {
  shipping: {
    title: 'Shipping & Discreet Delivery Policy',
    sections: [
      {
        heading: 'Order Processing Time',
        text: `All confirmed orders are processed and packed within ${SITE_CONFIG.contact.dispatchTime} after payment confirmation or COD booking.`,
      },
      {
        heading: '100% Discreet Packaging',
        text: 'Every parcel is shipped inside a plain, sealed, unmarked outer box with no mention of the product name or claims on the shipping label.',
      },
      {
        heading: 'Delivery Timeline & Shipping Cost',
        text: `Standard Pan-India shipping is FREE on all pack options. Estimated delivery is ${SITE_CONFIG.contact.deliveryWindow}, depending on your destination PIN code and courier serviceability.`,
      },
      {
        heading: 'Live Tracking ID',
        text: 'A unique Tracking ID (format: JZF-YYMM-XXXX) is generated immediately at checkout so you can check your order status anytime on our website.',
      },
    ],
  },
  refund: {
    title: 'Return, Replacement & Refund Policy',
    sections: [
      {
        heading: 'Damaged or Incorrect Parcel',
        text: `If your order arrives damaged, leaking, or with the wrong pack count, please email ${SITE_CONFIG.contact.supportEmail} within 48 hours of delivery with unboxing photos and your Tracking ID for a prompt replacement.`,
      },
      {
        heading: 'Consumable Wellness Products',
        text: 'For hygiene and safety reasons, opened or partially used food and herbal coffee boxes cannot be returned or resold.',
      },
      {
        heading: 'Order Cancellations',
        text: 'Orders may be cancelled before dispatch by contacting customer support with your Tracking ID and Order Reference Number.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'Customer Information Usage',
        text: 'Your name, mobile number, email, and shipping address are used solely to pack, dispatch, confirm payment, and provide order tracking support.',
      },
      {
        heading: 'Local Browser Storage',
        text: 'To let you quickly revisit your Tracking ID and order receipt on this device, recent order summaries are stored securely in your browser’s local storage.',
      },
      {
        heading: 'Contact for Data Inquiries',
        text: `For any privacy questions, please reach out to ${SITE_CONFIG.contact.policyEmail}.`,
      },
    ],
  },
  terms: {
    title: 'Terms of Use & Wellness Disclaimer',
    sections: [
      {
        heading: 'Herbal Beverage Notice',
        text: `${SITE_CONFIG.brandName} is marketed as a botanical wellness coffee blend. It is not a medical drug and makes no guaranteed clinical enlargement claims. Results vary individually.`,
      },
      {
        heading: 'Precautions',
        text: 'Do not consume if pregnant, nursing, under 18 years of age, or sensitive to caffeine or herbal extracts unless advised by your doctor.',
      },
      {
        heading: 'Payment Verification',
        text: 'Orders paid via UPI QR code are confirmed after verifying the payment reference/UTR number before final dispatch.',
      },
    ],
  },
};

export const PolicyModal: React.FC<PolicyModalProps> = ({ policy, onClose }) => {
  if (!policy) return null;
  const content = POLICY_CONTENT[policy];

  return (
    <div
      className="fixed inset-0 z-50 bg-espresso-deep/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[85vh] overflow-y-auto bg-ivory rounded-3xl shadow-2xl border border-espresso/15 p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close policy dialog"
          className="absolute top-5 right-5 p-2 rounded-full border border-espresso/15 hover:bg-linen transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-papaya">
          {SITE_CONFIG.brandShort} Store Policies
        </span>
        <h3 className="font-serif text-3xl font-semibold text-espresso mt-1 mb-6 pr-8">
          {content.title}
        </h3>

        <div className="space-y-5">
          {content.sections.map((sec) => (
            <div key={sec.heading} className="pb-4 border-b border-espresso/8 last:border-b-0">
              <h4 className="text-sm font-bold text-espresso mb-1">{sec.heading}</h4>
              <p className="text-sm text-espresso-muted leading-relaxed">{sec.text}</p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full py-3 rounded-full bg-espresso text-ivory text-sm font-semibold hover:bg-papaya transition-colors"
        >
          Got It
        </button>
      </div>
    </div>
  );
};
