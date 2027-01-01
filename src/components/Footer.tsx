import { ExternalLink } from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-obsidian text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 border-b border-ivory/15 pb-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="inline-block">
              <span className="font-display text-4xl font-medium tracking-[0.22em] text-ivory">
                {BRAND_INFO.name}
              </span>
              <span className="mt-1 block text-[0.65rem] uppercase tracking-[0.32em] text-gold-soft">
                {BRAND_INFO.subtitle}
              </span>
            </a>
            <p className="mt-5 max-w-sm text-[0.88rem] leading-relaxed text-ivory/70">
              {BRAND_INFO.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[0.64rem] font-medium uppercase tracking-[0.26em] text-gold-soft">
              Navigate
            </h2>
            <ul className="mt-4 space-y-2.5 text-[0.86rem] text-ivory/80">
              <li>
                <a href="#collections" className="transition-colors hover:text-gold-soft">
                  Collections
                </a>
              </li>
              <li>
                <a href="#lookbook" className="transition-colors hover:text-gold-soft">
                  Lookbook Archive
                </a>
              </li>
              <li>
                <a href="#reels" className="transition-colors hover:text-gold-soft">
                  Studio Reels
                </a>
              </li>
              <li>
                <a href="#maker" className="transition-colors hover:text-gold-soft">
                  The Maker
                </a>
              </li>
              <li>
                <a href="#commission" className="transition-colors hover:text-gold-soft">
                  Custom Commission
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-[0.64rem] font-medium uppercase tracking-[0.26em] text-gold-soft">
              Inquire &amp; Follow
            </h2>
            <p className="mt-4 font-display text-2xl text-ivory">
              {BRAND_INFO.facebookHandle}
            </p>
            <p className="mt-2 text-[0.84rem] leading-relaxed text-ivory/65">
              {BRAND_INFO.locationNote}
            </p>
            <a
              href={BRAND_INFO.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 border border-ivory/25 px-5 py-2.5 text-[0.68rem] uppercase tracking-[0.2em] text-ivory transition-colors hover:border-gold-soft hover:bg-velvet"
            >
              <span>Visit Facebook</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-[0.72rem] text-ivory/55 sm:flex-row sm:items-center">
          <p>© {year} ZAFRA Creation &amp; Bouquet. Crafted with care.</p>
          <p>Frontend design edition · Prepared for Vercel &amp; future backend integration</p>
        </div>
      </div>
    </footer>
  );
}
