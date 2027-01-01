export type BouquetCategory =
  | 'fuzzy-wire'
  | 'satin-ribbon'
  | 'crochet'
  | 'bespoke';

export type BouquetSize = 'Petite' | 'Regular' | 'Grand' | 'Custom';

export interface BouquetItem {
  id: string;
  slug: string;
  name: string;
  category: BouquetCategory;
  categoryLabel: string;
  size: BouquetSize;
  /** Indicative sample price range (PHP) for design preview — replace via backend API */
  priceLabel: string;
  palette: string[];
  accentHex: string;
  image: string;
  featured?: boolean;
  hasLights?: boolean;
  hasPlush?: boolean;
  materials: string[];
  description: string;
  tags: string[];
  isAvailable: boolean;
}

export interface CollectionOverview {
  id: BouquetCategory;
  index: string;
  title: string;
  italicWord: string;
  subtitle: string;
  description: string;
  coverImage: string;
  pieceCount: number;
}

export interface StudioReel {
  id: string;
  title: string;
  caption: string;
  durationLabel: string;
  videoSrc: string;
  posterSrc: string;
  category: BouquetCategory;
}

export interface CustomOrderDraft {
  customerName: string;
  contactChannel: 'Facebook Messenger' | 'Instagram DM' | 'SMS / Call';
  contactHandle: string;
  occasion: string;
  medium: BouquetCategory | 'mixed';
  colorPalette: string;
  addOns: string[];
  targetDate: string;
  budgetRange: string;
  notes: string;
  referencedBouquets: Array<{ id: string; name: string }>;
}

export interface OrderSubmissionResult {
  referenceCode: string;
  submittedAt: string;
  mode: 'mock-frontend' | 'live-api';
  message: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
