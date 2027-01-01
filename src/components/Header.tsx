import { useEffect, useRef, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';
import { useDialogLightDismiss } from '../hooks/useReveal';

interface HeaderProps {
  savedCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { href: '#collections', label: 'Collections' },
  { href: '#lookbook', label: 'Lookbook' },
  { href: '#reels', label: 'Studio Reels' },
  { href: '#maker', label: 'The Maker' },
  { href: '#commission', label: 'Commission' },
];

export function Header({ savedCount, onOpenBag }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const mobileNavRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useDialogLightDismiss(mobileNavRef, () => {});

  const openMobileNav = () => mobileNavRef.current?.showModal();
  const closeMobileNav = () => mobileNavRef.current?.close();

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-ivory/95 backdrop-blur-md border-b border-obsidian/10 py-3'
            : 'bg-ivory/80 backdrop-blur-sm border-b border-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
          {/* Brand Wordmark */}
          <a
            href="#top"
            className="group flex flex-col leading-none focus-visible:outline-offset-4"
            aria-label="ZAFRA Creation and Bouquet — Home"
          >
            <span className="font-display text-2xl font-medium tracking-[0.22em] text-obsidian transition-colors group-hover:text-velvet md:text-[1.7rem]">
              {BRAND_INFO.name}
            </span>
            <span className="mt-0.5 text-[0.62rem] font-medium uppercase tracking-[0.28em] text-velvet">
              {BRAND_INFO.subtitle}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[0.78rem] font-medium uppercase tracking-[0.16em] text-obsidian/80 transition-colors hover:text-velvet"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3 md:gap-5">
            <button
              type="button"
              onClick={onOpenBag}
              className="group inline-flex cursor-pointer items-center gap-2.5 border border-obsidian/22 bg-ivory px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-obsidian transition-colors hover:border-velvet hover:bg-velvet hover:text-ivory"
              aria-label={`Open inquiry bag (${savedCount} saved)`}
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Inquiry Bag</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center bg-velvet px-1.5 text-[0.64rem] font-semibold tabular-nums text-ivory transition-colors group-hover:bg-ivory group-hover:text-velvet">
                {savedCount}
              </span>
            </button>

            <button
              type="button"
              onClick={openMobileNav}
              className="inline-flex cursor-pointer items-center justify-center border border-obsidian/15 p-2 text-obsidian transition-colors hover:border-velvet hover:text-velvet lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (<dialog>) */}
      <dialog
        ref={mobileNavRef}
        closedby="any"
        aria-labelledby="mobile-nav-title"
        className="mobile-nav-dialog border-l border-gold/30 bg-obsidian text-ivory shadow-[0_24px_80px_-12px_rgba(0,0,0,0.6)]"
      >
        <div className="flex h-full flex-col justify-between p-7">
          <div>
            <div className="flex items-center justify-between border-b border-ivory/15 pb-5">
              <div>
                <h1
                  id="mobile-nav-title"
                  className="font-display text-2xl tracking-[0.2em] text-ivory"
                >
                  {BRAND_INFO.name}
                </h1>
                <p className="mt-0.5 text-[0.6rem] uppercase tracking-[0.28em] text-gold-soft">
                  {BRAND_INFO.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={closeMobileNav}
                className="cursor-pointer p-2 text-ivory/80 transition-colors hover:text-gold-soft"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-8 flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileNav}
                  className="flex items-baseline justify-between border-b border-ivory/10 py-4 font-display text-2xl tracking-wide text-ivory transition-colors hover:text-gold-soft"
                >
                  <span>{link.label}</span>
                  <span className="font-sans text-[0.65rem] tracking-[0.2em] text-gold-soft/75">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-3 border-t border-ivory/15 pt-5 text-xs text-ivory/70">
            <p className="font-medium uppercase tracking-[0.2em] text-gold-soft">
              {BRAND_INFO.facebookHandle}
            </p>
            <p className="leading-relaxed">
              Design preview storefront · Custom commissions open for satin ribbon, fuzzy wire, crochet, and cosplay gifts.
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
