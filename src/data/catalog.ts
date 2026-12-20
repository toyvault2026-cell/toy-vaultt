import type {
  CategorySlug,
  Product,
  ProductGalleryImage,
  ProductSpecRow,
  ProductVariant,
} from '../lib/shopifyCsv';

export type {
  CategorySlug,
  Product,
  ProductGalleryImage,
  ProductSpecRow,
  ProductVariant,
};

export interface CategoryCardItem {
  slug: CategorySlug;
  title: string;
  img: string;
  alt: string;
}

export interface BrandItem {
  name: string;
  display: string;
  slug: string;
}

export interface InfoModalContent {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export const CSV_ASSET_PATH = '/assets/aistudio/products_export_1_7ac88f56.csv';

export const STORE_CONTACT = {
  whatsappNumber: '919791691028',
  whatsappDisplay: '+91 97916 91028',
  instagramHandle: '@_toy_vault_',
  instagramUrl: 'https://www.instagram.com/_toy_vault_/',
  whatsappBaseUrl: 'https://wa.me/919791691028',
} as const;

export const IMAGES = {
  hero: 'https://lh3.googleusercontent.com/aida/ALJJyrBpD4OoBqzLoa-ZEC3EvjHh9rCXjetiN0Gz4nbY5Pj_11C7bx6cAzE0Z8z2ZWcT1orireO2-wrVCA-KgeaLo8AggYGeQnMwNzvPXux4DyEDORMN-toNWIMjuasoT6voP3pPEv2IGPipbOcSQNo-NzQHTnMj69OTPZNcnX3nzYvDeJvC_VS4G36jiwR-yZ7UObKJHOdtLVA4TD6oLiAthaiwbjqXaDkJyCHv8FSZt2HNgloZHwi8jSXd',
  catRcCars: 'https://lh3.googleusercontent.com/aida/ALJJyrBevw8YP41KICmWRLD2emV45uVPrUhKYuZkq5kX8L_fGZoJOq0CbvRc3a543NLYZkaodK68-x0XJqkBfVV7XyR27eS_W7C8CjwAVAXi8oDRBef7QkoUfHgALnJef3dAvN7THSJUi15xKdtLTe06ek0wEwnDxZUbn2I6_bZbt131ht9WP1wHHYFg8iN6lwmZ0kiN6wpSw_xaSUrHSwu8NqwUebWWonoHLM3shCEX6TVDZZxhoQ',
  catDiecast: 'https://lh3.googleusercontent.com/aida/ALJJyrDByy9xxR43LHpIQUvVQyxdjhRfAJh6vH6VcHy_HmXB-XAj0l1Evc-yaPJQOooSjTciwIjWE4Va0EgQXrjTLVuh5KpRwJX3gscmlHTZhhR2jJYoZaK1sy4y7838zDyYlZjQ1KXkhTlR8Mmod8CXq4INQNp7lwdaVciNMMVsePJyksjuS39nBsx5vESaZc9l7GMCYPC8mLOipLDu-KYzu9xDez1QxIIsnFXGVcjx9D4ycN_B5leiVu0bozk',
  catHotWheels: 'https://lh3.googleusercontent.com/aida/ALJJyrD8Rbe1KS3L2s0DR8VvP0H0f0GvSVfhiZnWlcBnXVIkIcqc_J0Ev-Hr10OwFknV3tiCmf-aiVez5ql19w-1edLGUTYRHLb8b_fZKr23pCz__yWlsaq4RZZofJP5EFDZw58ngPfdBUx1CvsGDgYpkgTBihpPNc4RlV3GCpCESOSzYwBxaDXsjk7bZDrECLqJEvej_VyS4ym8E8hrvlLff6KPihYgPGlUgBTJS9tuzMTy77q2rkfKVEU',
  catConstruction: 'https://lh3.googleusercontent.com/aida/ALJJyrB9EczFk6j1g0rltyU96B9_SFCslVwPn8mhYxHEydqLJ0Bd4j-F4y78DjOMXEuzyHqTjJ4aoGsgGhrZTo10E0B7qF4u7tKo8UyBR-6P5bvA-YxQOl4M4B6KNqFF7mIhTTacwjWeSSNuR_RFL2fTgUkLWakDcZvptRxaki2SUpQDiOtG8KvrAPqIOjhEsDoFc6KEyuQ2lkrLz8tA5Qd7tlughM9_YuZoy-LIPEo4ZNmTQgr0B6mg57zFvA',
  catRcJets: 'https://lh3.googleusercontent.com/aida/ALJJyrBkPPAApNgrjBiyFR57KelFTXdgrvE8WOg8jHLwAcvZUVMll6DNHO5NMiv6jYXGS5OdZIX1eNTM093m7e3_u0lVir70tUqAnyHuOhlBQoPPwuKT0eQU1WkUPYfF8IqV1RSpUptc9j4RO0Uvdjcn7wAompQyuAkzrW8bvsR85wqZz2WXtOA0WAkNo2K5BcMwXdiM-7TInHBuACoT_ProDTsTfUOP2r2OJT1ynm9VKRTqBj1NR5Q',
  catActionFigures: 'https://lh3.googleusercontent.com/aida/ALJJyrCFGIv9-VjDos3htNnVwHEKd90wE_EqNMMoHmPWZ7ABQ-FsLhPnbgvHrUOn5-PAcs2isg14rwIjyOYIf96nxhauLKBloRrXoMLwIol-Z7ney_CO-yEhiaTOSPlEsRzRfAduBfbjVxu9lnglkSeB24ibLjv2sJI09d86vbkhaA6KaqVzhy_afCbl-V-iE4Gk3JFWwtgeDl5nofuhM1ASXpV59AOanfqD0UDesrwuphbl5i94A-zMduVOsghh5Q',
  catCollectibles: 'https://lh3.googleusercontent.com/aida/ALJJyrC-pyLO2FVEzU175rqabDCgtZs6ziP9GGfiDIYx0Cih6KBDzlhHpMibfVGWL73omn-V8UuKebL5E-QRogCbKnNXev0FRWE9ETZsqQF6_BjGVWJFc3laNvE2_8E9Q1PNyOhFAXjeelBJbCI7MTJqiab4AQ5JsxhIK6hhBbED99gqaZ9dFGt11nM_dOzUkrFSL5Hgg5lgSLfZ0B90hVvnFWBsiN0Z2GLSpV0h3rYDGcXoEiJKcNBmxPRpS32qWRlATdhSIA',
  catGarages: 'https://lh3.googleusercontent.com/aida/ALJJyrDTtQIWRk8rWeHDw56MpRxeKBHUYRk46MPxMBClWEXWeusU9wwlOJkIo__pDxV8HDtnKaQWX7XLAQswPI59eTSsETswrFGKLg4ggr-RI-bG1Y9a5I9_sHS-ZeM40ap-Untl4aJ5FXE6h0ybDWCGZIIKG-js9jg4QtoNmTBmdxnEgu-m38j7FM149r7d2hhlahLFkE8lj6z2C_mnOvHHTH5SC1Kx0iFY7fOE1PLUK_xbIgaK7zOqn388ov3kvtwx',
  featuredVaultEdition: 'https://lh3.googleusercontent.com/aida/ALJJyrCd2F1EZy1uhao80RkZw-BLbk85B3zsgQG11ybGj4HXO_MhdQX0_Jwj_8dSHjLTjnODTl9yJW96lrH6JGwcQ18xgC-s0vCAqoNLkab_posTcw-2Fv3ueLNjeXFsfKesAStzmh4NLpy8-pJw9dlIEa01ia-D1cnyIr-TYZ2E3A43IWkfK2m7lY8ij_YJw7JuIQI2hO8zNQ0WciR1W2S-M-jzJaEMF5KA9asqjCXewrYwXcZ54HpbKz4HZx1sn2rGAg',
} as const;

export const CATEGORIES: CategoryCardItem[] = [
  { slug: 'rc', title: 'RC Cars', img: IMAGES.catRcCars, alt: 'RC Cars' },
  { slug: 'diecast', title: 'Die-Cast Cars & Bikes', img: IMAGES.catDiecast, alt: 'Die-Cast Cars & Bikes' },
  { slug: 'hot-wheels', title: 'Hot Wheels', img: IMAGES.catHotWheels, alt: 'Hot Wheels' },
  { slug: 'construction', title: 'Construction Vehicles', img: IMAGES.catConstruction, alt: 'Construction Vehicles' },
  { slug: 'rc-aviation', title: 'RC Jets & Helicopters', img: IMAGES.catRcJets, alt: 'RC Jets & Helicopters' },
  { slug: 'figures', title: 'Action Figures', img: IMAGES.catActionFigures, alt: 'Action Figures' },
  { slug: 'collectibles', title: 'Collectibles & Playsets', img: IMAGES.catCollectibles, alt: 'Collectibles & Playsets' },
  { slug: 'garages', title: 'Die-Cast Garages & Displays', img: IMAGES.catGarages, alt: 'Die-Cast Garages & Displays' },
];

export const FEATURED_BRANDS: BrandItem[] = [
  { name: 'Hot Wheels', display: 'HOT WHEELS', slug: 'hot-wheels' },
  { name: 'JADA Toys', display: 'JADA TOYS', slug: 'jada' },
  { name: 'Bburago', display: 'Bburago', slug: 'bburago' },
  { name: 'POP RACE', display: 'POP RACE', slug: 'pop-race' },
  { name: 'Trends Hobby', display: 'Trends Hobby', slug: 'trends' },
  { name: 'CCA', display: 'CCA', slug: 'cca' },
];

export const SHOP_FILTER_CATEGORIES: { slug: CategorySlug; label: string }[] = [
  { slug: 'all', label: 'All Departments' },
  { slug: 'diecast', label: 'Die-Cast Cars & Bikes' },
  { slug: 'hot-wheels', label: 'Hot Wheels' },
  { slug: 'rc', label: 'RC Vehicles' },
  { slug: 'construction', label: 'Construction Vehicles' },
  { slug: 'garages', label: 'Die-Cast Garages & Displays' },
  { slug: 'figures', label: 'Action Figures' },
  { slug: 'collectibles', label: 'Collectibles & Playsets' },
  { slug: 'rc-aviation', label: 'RC Jets & Helicopters' },
];

export const INFO_MODALS: Record<string, InfoModalContent> = {
  about: {
    id: 'about',
    title: 'About Toy Vault',
    paragraphs: [
      'TOY VAULT is a curated destination for fine die-cast automobiles, precision radio-controlled machines, articulated action figures, and display-grade collectibles across India.',
      'Every piece in our catalog is sourced directly from authorized distributors and inspected for factory-sealed packaging and collector-grade finish before dispatch.',
    ],
  },
  contact: {
    id: 'contact',
    title: 'Contact Us',
    paragraphs: [
      'Reach our hobby specialists 7 days a week for real-time stock checks, box-condition photos, sizing advice, or custom sourcing requests.',
    ],
    bullets: [
      'WhatsApp Concierge: +91 97916 91028',
      'Instagram: @_toy_vault_',
      'Dispatch Hours: Monday to Sunday, 10:00 AM – 8:00 PM IST',
    ],
  },
  faq: {
    id: 'faq',
    title: 'Frequently Asked Questions',
    paragraphs: [
      'How do I place an order? Tap "ENQUIRE ON WHATSAPP" on any product page or send us a DM on Instagram. We confirm stock immediately and share secure payment details.',
      'Are your models authentic and sealed? Yes. All brands in the TOY VAULT catalogue are 100% genuine and carefully inspected before shipment.',
    ],
  },
  shipping: {
    id: 'shipping',
    title: 'Shipping Policy',
    paragraphs: [
      'Orders are dispatched pan-India within 24 hours in collector-safe double-walled boxes with bubble-wrap corner protection.',
      'Complimentary express delivery applies automatically to all orders over ₹2,499. Tracking details are shared directly over WhatsApp upon pickup.',
    ],
  },
  returns: {
    id: 'returns',
    title: 'Return and Refund Policy',
    paragraphs: [
      'We offer a 30-day hassle-free return window for unopened, factory-sealed items in original condition.',
      'If a parcel arrives damaged in transit, please share an unboxing video within 48 hours on WhatsApp (+91 97916 91028) for an immediate replacement or full refund.',
    ],
  },
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    paragraphs: [
      'TOY VAULT respects your privacy. Your wishlist preferences are stored locally in your browser, and any contact details shared during WhatsApp ordering are used strictly for fulfilling and supporting your order.',
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms and Conditions',
    paragraphs: [
      'Prices displayed are inclusive of applicable taxes in Indian Rupees (INR). Limited-run collector editions are allocated on a first-confirmed basis via WhatsApp or Instagram.',
    ],
  },
};

export function formatINR(value: number): string {
  return '₹' + Math.round(value).toLocaleString('en-IN');
}

export function buildWhatsAppOrderUrl(
  productName: string,
  price: number,
  qty?: number,
  variantTitle?: string
): string {
  const variantPart =
    variantTitle && variantTitle !== 'Standard Edition' && variantTitle !== 'Default Title'
      ? ` [${variantTitle}]`
      : '';
  const qtySuffix = qty && qty > 0 ? ` - Qty: ${qty}` : '';
  const msg = `Hi TOY VAULT, I would like to enquire about ${productName}${variantPart} (${formatINR(price)})${qtySuffix}.`;
  return `${STORE_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(msg)}`;
}

export function getRelatedProducts(
  products: Product[],
  product: Product,
  count = 4
): Product[] {
  return products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const aSameBrand = a.brand === product.brand ? 1 : 0;
      const bSameBrand = b.brand === product.brand ? 1 : 0;
      const aCatMatch = a.categories.some((c) => product.categories.includes(c)) ? 2 : 0;
      const bCatMatch = b.categories.some((c) => product.categories.includes(c)) ? 2 : 0;
      const diff = bCatMatch + bSameBrand - (aCatMatch + aSameBrand);
      if (diff !== 0) return diff;
      return b.popularity - a.popularity;
    })
    .slice(0, count);
}
