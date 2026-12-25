import {
  GalleryImageItem,
  IngredientItem,
  PackOption,
  ReviewSlot,
  ShippingMethod,
} from '../types/order';

/**
 * ============================================================
 * CENTRAL CONFIGURATION — EDIT EVERYTHING HERE
 * ============================================================
 * Update UPI ID, WhatsApp number, email, pricing, or promo code
 * in one place without touching any UI component files.
 */
export const SITE_CONFIG = {
  brandShort: 'JUZFIT',
  brandName: 'Juzfit Papaya Breast Coffee',
  tagline: 'Papaya Pueraria Herbal Wellness Coffee Blend',
  currency: '₹',

  // Payment Settings (Matches "Only Online Billing Accepting" prepaid UPI flow)
  payment: {
    upiId: 'px3636@nsdl',
    merchantName: 'Juzfit Papaya Breast Coffee',
    customQrImagePath: '/images/payment/qr-code.jpg', // Real merchant payment QR image
    enableCod: false, // False matches "Only Online Billing Accepting" on product banners (set true to enable COD)
    codFee: 0,
    onlineOnlyNote: 'Only Online Prepaid Billing Accepted (UPI / GPay / PhonePe / Paytm)',
  },

  // Contact & Support (Updated to client mobile number 8905204499 + juzfiit.in reference emails)
  contact: {
    phoneDisplay: '8905204499',
    whatsappNumber: '918905204499',
    supportEmail: 'juzfiitindiaa@gmail.com',
    policyEmail: 'contact@juzfiit.in',
    supportHours: 'Mon – Sun, 9:00 AM – 9:00 PM IST',
    dispatchTime: '1–2 business days (Speed Post +₹99 extra)',
    deliveryWindow: '3–5 business days across India',
  },

  // Shipping Methods (Standard FREE vs Speed Post +₹99 extra)
  shippingMethods: [
    {
      id: 'standard',
      label: 'Standard Discreet Shipping',
      eta: '4–6 Business Days',
      price: 0,
      description: 'Plain unmarked parcel across India',
    },
    {
      id: 'express',
      label: 'Speed Post Express Delivery',
      eta: '24–48 Hr Priority Dispatch',
      price: 99,
      description: 'Extra fast India Speed Post (+₹99)',
    },
  ] as ShippingMethod[],

  // Promo code configuration
  promoCodes: {
    JUZFIT10: { percent: 10, label: '10% Welcome Savings' },
    GLOW10: { percent: 10, label: '10% Herbal Ritual Off' },
  } as Record<string, { percent: number; label: string }>,

  // Product Images — placed in public/images/product/
  images: {
    gallery: [
      {
        src: '/images/product/hero.jpg',
        fileName: 'hero.jpg',
        alt: 'Juzfit Papaya Breast Coffee box with sachets, cup, and fresh papaya',
        label: 'Morning Ritual',
        aspectHint: 'Lifestyle Hero',
        fit: 'cover',
        bgClass: 'bg-[#FDF3F6]',
      },
      {
        src: '/images/product/gallery-1.jpg',
        fileName: 'gallery-1.jpg',
        alt: 'Juzfit Papaya Coffee Solid Beverage Box with 2 Sachets',
        label: 'Pack & Sachets',
        aspectHint: 'Studio Packshot',
        fit: 'contain',
        bgClass: 'bg-white',
      },
      {
        src: '/images/product/gallery-2.jpg',
        fileName: 'gallery-2.jpg',
        alt: 'Juzfit Papaya Coffee box on wooden kitchen table with brewed mug',
        label: 'Kitchen Ritual',
        aspectHint: 'Lifestyle View',
        fit: 'cover',
        bgClass: 'bg-linen',
      },
      {
        src: '/images/product/gallery-3.jpg',
        fileName: 'gallery-3.jpg',
        alt: 'Presenting the Juzfit Papaya Coffee pink box',
        label: 'Box Preview',
        aspectHint: 'Hand-held View',
        fit: 'cover',
        bgClass: 'bg-linen',
      },
      {
        src: '/images/product/gallery-4.jpg',
        fileName: 'gallery-4.jpg',
        alt: 'Juzfit Papaya Breast Coffee Plans — 10 Days ₹595, 20 Days ₹699, 30 Days ₹855',
        label: 'Plan Guide',
        aspectHint: 'Pricing Poster',
        fit: 'contain',
        bgClass: 'bg-[#FDF3F6]',
      },
    ] as GalleryImageItem[],
    ingredientsBanner: {
      src: '/images/product/ingredients.jpg',
      fileName: 'ingredients.jpg',
      alt: 'Papaya cubes, roasted coffee beans, mug and Juzfit Papaya Coffee box',
      label: 'Botanical Blend Visual',
      aspectHint: 'Natural Lifestyle Photo',
      fit: 'cover' as const,
      bgClass: 'bg-linen',
    },
    ritualBanner: {
      src: '/images/product/ritual.jpg',
      fileName: 'ritual.jpg',
      alt: 'Juzfit Papaya Breast Coffee complete plan poster with sachets and cup',
      label: 'Plans & Highlights',
      aspectHint: 'Product Overview Poster',
      fit: 'contain' as const,
      bgClass: 'bg-[#FCEEF3]',
    },
  },

  // Seasonal Festive Badge (set enabled: false after New Year to remove instantly)
  festive: {
    enabled: true,
    label: 'Christmas & New Year Special',
    shortTag: 'Holiday Edit',
  },

  // Admin Dashboard Access — stores SHA-256 hash only (never plaintext).
  // Optionally override via Vercel env var VITE_ADMIN_PASS_HASH.
  admin: {
    passwordHash:
      (import.meta.env.VITE_ADMIN_PASS_HASH as string | undefined) ||
      '126176a90ba3a81aeb2783844bdbd6ce9bf391224502db84d8e5736a6b7ac75f',
  },

  // Customer Rating Snapshot
  ratingSummary: {
    score: '4.8',
    label: 'Customer Satisfaction',
    basedOn: 'Trusted for discreet packing, smooth taste & fast delivery',
  },
};

// 30 Days highlighted FIRST with 7 Days Results Guarantee badge; size shown on every plan
export const PACK_OPTIONS: PackOption[] = [
  {
    id: 'plan-30',
    name: '30 Days (5–6 Inch)',
    shortLabel: '30 Days',
    boxes: 3,
    supplyText: 'Size: 5–6 Inch • 7 Days Results Guarantee*',
    price: 855,
    mrp: 2199,
    badge: '7 Days Results Guarantee',
    perBoxPrice: 285,
    highlights: 'Size: 5–6 Inch • Best Value',
  },
  {
    id: 'plan-20',
    name: '20 Days (3–4 Inch)',
    shortLabel: '20 Days',
    boxes: 2,
    supplyText: 'Size: 3–4 Inch • Popular Choice',
    price: 699,
    mrp: 1499,
    badge: 'Most Popular',
    perBoxPrice: 350,
    highlights: 'Size: 3–4 Inch • Save 53%',
  },
  {
    id: 'plan-10',
    name: '10 Days (2–3 Inch)',
    shortLabel: '10 Days',
    boxes: 1,
    supplyText: 'Size: 2–3 Inch • Starter Pack',
    price: 595,
    mrp: 999,
    badge: 'Starter',
    perBoxPrice: 595,
    highlights: 'Size: 2–3 Inch • Trial Pack',
  },
];

export const INGREDIENTS: IngredientItem[] = [
  {
    id: 'papaya',
    name: 'Papaya Extract',
    latinOrTag: 'Carica papaya • Papain & Vitamin A',
    role: 'Primary Botanical Core',
    description:
      'Rich in natural enzymes (papain & chymotrypsin), carotene, vitamin A, and 17+ amino acids traditionally featured in women’s nourishment and wellness rituals.',
    benefits: ['Natural papain & antioxidants', 'Supports feminine nourishment', 'Smooth subtle fruity aroma'],
    accentColor: '#C95D3A',
  },
  {
    id: 'pueraria',
    name: 'Pueraria Root Extract',
    latinOrTag: 'Pueraria mirifica • Isoflavones',
    role: 'Phyto-Wellness Support',
    description:
      'A classic oriental root prized for naturally occurring plant isoflavones. Formulated as the signature complement to papaya extract in Juzfit’s daily blend.',
    benefits: ['Plant-based isoflavones', 'Traditional toning herb', 'Targeted women’s blend'],
    accentColor: '#A54426',
  },
  {
    id: 'green-coffee',
    name: 'Green Coffee Beans',
    latinOrTag: 'Coffea arabica • Unroasted Extract',
    role: 'Clean Daily Energy',
    description:
      'Delivers rich antioxidants and natural chlorogenic compounds for gentle morning alertness and metabolism support without harsh jitters or afternoon crashes.',
    benefits: ['Balanced energy lift', 'Antioxidant rich', 'Metabolic wellness support'],
    accentColor: '#4F624D',
  },
  {
    id: 'ganoderma',
    name: 'Ganoderma Lucidum',
    latinOrTag: 'Reishi Mushroom • Adaptogen',
    role: 'Vitality & Balance',
    description:
      'Revered as a calming adaptogenic botanical, Reishi helps round out the coffee profile while supporting everyday stamina, resilience, and anti-fatigue wellness.',
    benefits: ['Adaptogenic daily support', 'Anti-fatigue vitality', 'Smooth earthy finish'],
    accentColor: '#6E4C3C',
  },
  {
    id: 'ginseng',
    name: 'Ginseng Extract',
    latinOrTag: 'Panax ginseng • Tonic Root',
    role: 'Focus & Stamina',
    description:
      'An invigorating herbal root traditionally used to nurture clear mental focus, healthy energy levels, and active daytime vitality.',
    benefits: ['Clear morning focus', 'Sustained stamina', 'Pairs seamlessly with coffee'],
    accentColor: '#B57B3E',
  },
  {
    id: 'lotus-garcinia',
    name: 'Lotus Leaf & Garcinia',
    latinOrTag: 'Botanical Balance Duo',
    role: 'Appetite & Lightness',
    description:
      'Thoughtfully paired with green coffee to help support mindful eating habits, curb mid-day cravings, and keep your morning routine feeling light.',
    benefits: ['Supports craving control', 'Lighter daily routine', 'Holistic wellness synergy'],
    accentColor: '#566A52',
  },
];

export const SUPPORTING_BOTANICALS = [
  'Fenugreek Seeds',
  'Yam Extract',
  'Rose Petals',
  'Dandelion',
  'Hawthorn Berry',
  'Lemon Peel',
  'Star Anise',
  'Ejiao',
];

// All 6 unique customer delivery, feedback & booking confirmation screenshots
export const REVIEW_SLOTS: ReviewSlot[] = [
  {
    id: 'rev-1',
    imagePath: '/images/reviews/review-1.jpg',
    fileName: 'review-1.jpg',
    caption: 'Customer received parcel in 3 days with photo confirmation',
    customerLabel: 'Delivery Done',
    location: 'Verified Buyer',
    packPurchased: '3rd Day Delivery',
    rating: 5,
  },
  {
    id: 'rev-2',
    imagePath: '/images/reviews/review-2.jpg',
    fileName: 'review-2.jpg',
    caption: 'Mumbai customer confirms safe discreet packaging & 3-day delivery',
    customerLabel: 'Safe Discreet Packing',
    location: 'Mumbai, MH',
    packPurchased: '3-Day Delivery',
    rating: 5,
  },
  {
    id: 'rev-3',
    imagePath: '/images/reviews/review-3.jpg',
    fileName: 'review-3.jpg',
    caption: 'New Delhi customer sharing positive feedback',
    customerLabel: 'Customer Feedback',
    location: 'New Delhi, DL',
    packPurchased: 'Papaya Coffee Ritual',
    rating: 5,
  },
  {
    id: 'rev-4',
    imagePath: '/images/reviews/review-4.jpg',
    fileName: 'review-4.jpg',
    caption: 'Customer message sharing consistent morning & evening routine feedback',
    customerLabel: 'Verified Review',
    location: 'India',
    packPurchased: 'Daily Routine Pack',
    rating: 5,
  },
  {
    id: 'rev-5',
    imagePath: '/images/reviews/review-5.jpg',
    fileName: 'review-5.jpg',
    caption: 'Customer feedback after 45-day course',
    customerLabel: '45-Day Update',
    location: 'Verified Buyer',
    packPurchased: 'Extended Routine',
    rating: 5,
  },
  {
    id: 'rev-6',
    imagePath: '/images/reviews/review-6.jpg',
    fileName: 'review-6.jpg',
    caption: 'Confirmed online UPI booking screenshot',
    customerLabel: 'Online Booking Done',
    location: 'Prepaid Order',
    packPurchased: 'UPI Online Billing',
    rating: 5,
  },
];

export const PRODUCT_SPECS = [
  { label: 'Product Name', value: 'Juzfit Papaya Breast Coffee (Papaya Coffee Solid Beverage)' },
  { label: 'Form', value: 'Instant Herbal Coffee Mix (Individual Pink Sachets)' },
  { label: 'Available Plans', value: '30 Days (5–6 Inch, ₹855) • 20 Days (3–4 Inch, ₹699) • 10 Days (2–3 Inch, ₹595)' },
  { label: 'Serving Size', value: '½ to 1 sachet (or 1 tsp) in ~200ml hot water / milk' },
  { label: 'Recommended Timing', value: 'Once daily, preferably before breakfast' },
  { label: 'Payment Mode', value: 'Only Online Prepaid Billing (UPI QR / GPay / PhonePe / Paytm)' },
  { label: 'Packaging', value: '100% Plain & Discreet Outer Parcel (privacy protected)' },
  { label: 'Dispatch Time', value: 'Standard Free (4–6 Days) • Speed Post (+₹99 extra)' },
  { label: 'Support Phone / WhatsApp', value: '+91 8905204499' },
];

export const FAQS = [
  {
    q: 'What is Juzfit Papaya Breast Coffee?',
    a: 'It is a specialty herbal instant coffee blend crafted with roasted & green coffee beans, Papaya Extract, Pueraria Root, Ganoderma Lucidum (Reishi), Ginseng, Lotus Leaf, Garcinia Cambogia, and traditional botanicals — created as a daily women’s wellness and energy beverage.',
  },
  {
    q: 'Which plans are available and how much do they cost?',
    a: 'Three plans are available: 30 Days Plan — Size 5–6 Inch (₹855, 7 Days Results Guarantee*), 20 Days Plan — Size 3–4 Inch (₹699), and 10 Days Plan — Size 2–3 Inch (₹595). Standard shipping is free, and Speed Post express delivery is +₹99 extra. Use code JUZFIT10 for 10% extra off.',
  },
  {
    q: 'Is Cash on Delivery (COD) available or only online billing?',
    a: 'We follow an Online Prepaid Billing flow only (no COD). You can pay securely via live UPI QR code using Google Pay, PhonePe, Paytm, BHIM, or any UPI app. Once you enter your UTR number (or attach your payment screenshot), your unique Tracking ID is generated immediately.',
  },
  {
    q: 'How should I prepare and drink it?',
    a: 'Empty ½ to 1 sachet (or 1 teaspoon) into a cup, pour approximately 200ml of hot water or warm milk, stir until fully dissolved, and enjoy warm before breakfast. Stay well-hydrated throughout the day.',
  },
  {
    q: 'Will my delivery parcel be discreet?',
    a: 'Yes! Privacy is our priority. Every Juzfit order ships in a plain, sealed, unmarked outer parcel without mentioning the product title on the shipping label.',
  },
  {
    q: 'How fast is delivery and how can I track my order?',
    a: 'Standard discreet shipping is FREE (4–6 business days). Speed Post priority delivery is available for +₹99 extra (24–48 hr dispatch). Use your generated Tracking ID (e.g. JZF-2612-XXXX) in the Track Order section or WhatsApp us at 8905204499.',
  },
  {
    q: 'When will I notice results? Are results guaranteed?',
    a: 'This is a natural herbal wellness beverage and individual experiences vary based on body type, consistency, nutrition, and lifestyle. It is not a medical drug and does not carry guaranteed medical or clinically proven enlargement claims.',
  },
  {
    q: 'Who should consult a doctor before using it?',
    a: 'Because the blend contains active coffee extracts and botanical phyto-ingredients (such as Pueraria root), anyone who is pregnant, nursing, under 18, caffeine-sensitive, or managing hormone-sensitive or medical conditions should consult a qualified healthcare professional before use.',
  },
];

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];
