# Image Placement Guide — Juzfit Papaya Breast Coffee

Just paste your real images into the folders below using the **exact file names** shown. Refresh your browser — the website automatically replaces the placeholder cards with your real photos (zero coding required!).

---

## 1. Product Images → `public/images/product/`

| File Name | Where it appears | Recommended Ratio |
| :--- | :--- | :--- |
| `hero.jpg` | Main Hero Product Photo (1st thumbnail) | `4:5` Portrait (e.g. 1000 × 1250 px) |
| `gallery-1.jpg` | Gallery Photo 2 (Inside Box / Sachets) | `4:5` Portrait |
| `gallery-2.jpg` | Gallery Photo 3 (Brewed Coffee Cup) | `4:5` Portrait |
| `gallery-3.jpg` | Gallery Photo 4 (Label / Ingredients) | `4:5` Portrait |
| `gallery-4.jpg` | Gallery Photo 5 (Discreet Parcel) | `4:5` Portrait |
| `ingredients.jpg` | Botanical Ingredients Showcase | `4:5` or `1:1` Square |
| `ritual.jpg` | Dark "How to Prepare" Ritual Section | `4:5` Portrait or `4:3` |

---

## 2. Customer Review Screenshots → `public/images/reviews/`

Drop your WhatsApp / Instagram / Google / Customer photo review screenshots here:

| File Name | Slot |
| :--- | :--- |
| `review-1.jpg` | Review Card 1 (opens full-size lightbox on click) |
| `review-2.jpg` | Review Card 2 |
| `review-3.jpg` | Review Card 3 |
| `review-4.jpg` | Review Card 4 |
| `review-5.jpg` | Review Card 5 |
| `review-6.jpg` | Review Card 6 |

*(Tip: `.jpg` is default — if you have `.png` or `.webp`, simply update the filename in `src/config/siteConfig.ts`.)*

---

## 3. Optional Custom Payment QR → `public/images/payment/`

- File name: `qr-code.png`
- By default, the website **automatically generates a live scannable UPI QR code** pre-filled with the exact order amount using `SITE_CONFIG.payment.upiId` inside `src/config/siteConfig.ts`.
- If you drop your own PhonePe / GPay / Paytm merchant QR image named `qr-code.png` into `public/images/payment/`, customers can view your custom QR directly in the checkout step!

---

## 4. Quick Settings to Edit Before Going Live

Open `src/config/siteConfig.ts` and update:
1. `SITE_CONFIG.payment.upiId` → Your real merchant UPI ID (e.g. `yourname@okaxis`)
2. `SITE_CONFIG.contact.whatsappNumber` → Your WhatsApp number with country code (e.g. `919876543210`)
3. `SITE_CONFIG.contact.supportEmail` → Confirm your support email
4. `PACK_OPTIONS` → Adjust prices or pack descriptions anytime
