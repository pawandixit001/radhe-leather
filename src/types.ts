export type PageRoute = 'home' | 'products' | 'contact';

export type CategoryId =
  | 'all'
  | 'handbags'
  | 'jackets'
  | 'wallets-belts'
  | 'shoes-loafers'
  | 'laptop-duffle'
  | 'accessories';

export interface ProductCategory {
  id: Exclude<CategoryId, 'all'>;
  name: string;
  shortName: string;
  description: string;
  moqLabel: string;
  image: string;
  imageAlt: string;
}

export interface ProductItem {
  id: string;
  sku: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  name: string;
  leatherGrade: 'Full-Grain Cowhide' | 'Top-Grain Leather' | 'Supple Lambskin' | 'Vegetable-Tanned Buffalo';
  summary: string;
  moq: string;
  moqQty: number;
  unitLabel: 'PCS' | 'PAIRS';
  leadTime: string;
  dimensions: string;
  thickness: string;
  hardware: string;
  lining: string;
  colors: string[];
  oemOptions: string[];
  packingSpec: string;
  image: string;
  imageAlt: string;
}

export interface QuoteBasketItem {
  productId: string;
  sku: string;
  name: string;
  categoryLabel: string;
  quantity: number;
  unitLabel: 'PCS' | 'PAIRS';
  preferredLeather: string;
  preferredColor: string;
  brandingMethod: string;
}

export interface SubmittedQuote {
  referenceId: string;
  submittedAt: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  targetMarket: string;
  freightMode: string;
  estimatedQuantity: string;
  category: string;
  leatherPreference: string;
  oemRequirements: string[];
  notes: string;
  basketItems: QuoteBasketItem[];
}
