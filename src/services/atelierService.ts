import { BOUQUETS, COLLECTIONS, FAQS, STUDIO_REELS } from '../data/catalog';
import type {
  BouquetCategory,
  BouquetItem,
  CollectionOverview,
  CustomOrderDraft,
  FaqItem,
  OrderSubmissionResult,
  StudioReel,
} from '../types/atelier';

/**
 * Frontend-first service adapter.
 *
 * When the backend is ready (Supabase, Firebase, Express, or Next/Vercel API routes):
 * 1. Set VITE_API_BASE_URL in Vercel Environment Variables.
 * 2. Swap `USE_MOCK_DATA` to read `Boolean(import.meta.env.VITE_API_BASE_URL)`.
 * 3. Uncomment/implement the fetch calls below while keeping UI components untouched.
 */
export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL ?? '',
  mode: (import.meta.env.VITE_API_BASE_URL ? 'live-api' : 'mock-frontend') as
    | 'mock-frontend'
    | 'live-api',
};

export interface BouquetQuery {
  category?: 'all' | BouquetCategory;
  search?: string;
}

export async function fetchBouquets(query: BouquetQuery = {}): Promise<BouquetItem[]> {
  // Future live endpoint: GET `${API_CONFIG.baseUrl}/api/bouquets?...`
  let items = [...BOUQUETS];
  if (query.category && query.category !== 'all') {
    items = items.filter((item) => item.category === query.category);
  }
  if (query.search?.trim()) {
    const q = query.search.trim().toLowerCase();
    items = items.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.palette.some((p) => p.toLowerCase().includes(q)) ||
        item.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }
  return items;
}

export async function fetchCollections(): Promise<CollectionOverview[]> {
  // Future live endpoint: GET `${API_CONFIG.baseUrl}/api/collections`
  return COLLECTIONS;
}

export async function fetchReels(): Promise<StudioReel[]> {
  // Future live endpoint: GET `${API_CONFIG.baseUrl}/api/reels`
  return STUDIO_REELS;
}

export async function fetchFaqs(): Promise<FaqItem[]> {
  // Future live endpoint: GET `${API_CONFIG.baseUrl}/api/faqs`
  return FAQS;
}

export function formatInquirySummary(draft: CustomOrderDraft): string {
  const lines = [
    `Hello ZAFRA Creation & Bouquet! I'd like to inquire about a custom order:`,
    ``,
    `• Name: ${draft.customerName || '—'}`,
    `• Preferred Contact: ${draft.contactChannel}${draft.contactHandle ? ` (${draft.contactHandle})` : ''}`,
    `• Occasion: ${draft.occasion || '—'}`,
    `• Medium: ${draft.medium}`,
    `• Color Palette / Theme: ${draft.colorPalette || 'Open to suggestions'}`,
    `• Target Date: ${draft.targetDate || 'Flexible'}`,
    `• Budget Range: ${draft.budgetRange || 'To be discussed'}`,
    draft.addOns.length ? `• Add-ons: ${draft.addOns.join(', ')}` : null,
    draft.referencedBouquets.length
      ? `• Saved Pieces: ${draft.referencedBouquets.map((b) => b.name).join(', ')}`
      : null,
    draft.notes ? `• Notes: ${draft.notes}` : null,
  ].filter(Boolean);

  return lines.join('\n');
}

export async function submitOrderInquiry(
  draft: CustomOrderDraft,
): Promise<OrderSubmissionResult> {
  // Future live endpoint:
  // const res = await fetch(`${API_CONFIG.baseUrl}/api/inquiries`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(draft),
  // });
  // return res.json();

  await new Promise((resolve) => setTimeout(resolve, 420));

  const code = `ZFR-${Math.floor(1000 + Math.random() * 9000)}`;

  // Persist locally in design-preview mode so users can inspect drafted inquiries across reloads
  try {
    const existing = JSON.parse(localStorage.getItem('zafra_preview_inquiries') ?? '[]');
    existing.unshift({ code, ...draft, createdAt: new Date().toISOString() });
    localStorage.setItem('zafra_preview_inquiries', JSON.stringify(existing.slice(0, 10)));
  } catch {
    // Ignore storage unavailability
  }

  return {
    referenceCode: code,
    submittedAt: new Date().toISOString(),
    mode: 'mock-frontend',
    message:
      'Design preview mode: your inquiry summary is saved locally and ready to copy or message directly on Facebook. Connect VITE_API_BASE_URL later to store orders in your backend.',
  };
}
