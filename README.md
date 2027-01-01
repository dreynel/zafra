# ZAFRA — Creation & Bouquet

Editorial storefront and lookbook for **ZAFRA Creation & Bouquet**, crafted with **Vite + React + TypeScript + Tailwind CSS v4**. Designed around the founder's crimson, obsidian, ivory, champagne-gold, and cosplay-inspired aesthetic.

## Features (Frontend Design Preview)
- **Asymmetric Editorial Hero** featuring the signature *Sunlit Meadow Grand* bouquet and owner portrait cameo.
- **Four Atelier Chapters**: Fuzzy Wire Blooms, Satin Ribbon Roses, Crochet Tulips, and Cosplay & Bespoke (including anime birthday and money bouquets).
- **42-Piece Filterable Lookbook** with category tabs, keyword search, fairy-light & plushie filters, color palette dots, and a full native `<dialog>` lightbox.
- **Studio Reels Showcase** featuring three vertical atelier MP4 videos on a dramatic obsidian band with lazy loading and custom playback controls.
- **The Maker Story** honoring the founder's cosplay eye for silhouette, layering, and color theory.
- **Inquiry Bag & Commission Builder** (persisted in `localStorage`) that generates a formatted reference summary ready to copy or send to `@ZAFRA Creation and Bouquet` on Facebook alongside a scannable QR code.

## Scripts
```bash
pnpm install
pnpm dev
pnpm run typecheck
pnpm run build
pnpm run preview
```

## Deploying to Vercel
1. Push this repository to GitHub/GitLab/Bitbucket (all web-optimized assets live inside `public/media/`).
2. Import the project into [Vercel](https://vercel.com).
3. `vercel.json` is pre-configured with Vite build settings, SPA fallback rewrites, and immutable cache headers for `/media/*` and `/assets/*`.
4. Note: Original uncropped client source archives (`images/`, `vids/`, root `.jpg` files) can stay out of production git via `.vercelignore` if you want smaller deployments.

## Connecting a Backend Later
All data fetching and order submission live behind a single typed service adapter:
- `src/types/atelier.ts` — domain interfaces (`BouquetItem`, `CustomOrderDraft`, `OrderSubmissionResult`, etc.)
- `src/services/atelierService.ts` — swap mock reads and `submitOrderInquiry` with live `fetch()` calls once `VITE_API_BASE_URL` is configured in Vercel Environment Variables.
