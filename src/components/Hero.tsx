import { ArrowDownRight, Sparkles } from 'lucide-react';
import { OWNER_PORTRAITS } from '../data/catalog';

export function Hero() {
  const muse = OWNER_PORTRAITS[0];

  return (
    <section
      id="top"
      className="atelier-grain relative overflow-x-clip border-b border-obsidian/8 bg-ivory pb-16 pt-8 md:pb-24 md:pt-12"
    >
      {/* Subtle blush tonal backdrop strip on right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[36%] bg-blush/55 lg:block"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
        {/* Editorial Copy Column */}
        <div className="lg:col-span-6 lg:pr-8">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-velvet" aria-hidden="true" />
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-velvet">
              Everlasting Floral Atelier
            </p>
          </div>

          <h1 className="font-display text-[clamp(2.85rem,6vw,5.15rem)] font-medium leading-[0.98] tracking-[-0.015em] text-obsidian">
            Blooms crafted to{' '}
            <em className="font-display italic font-normal text-velvet">stay</em>,
            <br />
            styled for the moments you keep.
          </h1>

          <p className="mt-7 max-w-[34rem] text-[0.98rem] leading-[1.75] text-ink-muted">
            Handmade satin ribbon roses, sculptural fuzzy-wire gardens, heirloom
            crochet tulips, and bespoke cosplay-inspired gift bouquets — composed by
            hand with theatrical softness and lasting detail.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#lookbook"
              className="group inline-flex items-center gap-2.5 bg-obsidian px-7 py-3.5 text-[0.75rem] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-velvet"
            >
              <span>Explore Lookbook</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#commission"
              className="inline-flex items-center gap-2 border border-obsidian/25 bg-transparent px-7 py-3.5 text-[0.75rem] font-medium uppercase tracking-[0.2em] text-obsidian transition-colors hover:border-velvet hover:text-velvet"
            >
              <span>Commission a Piece</span>
            </a>
          </div>

          {/* Quiet Editorial Craft Index (no fake KPI numbers) */}
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-obsidian/12 pt-6">
            <div>
              <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-ink-muted">
                Mediums
              </dt>
              <dd className="mt-1.5 font-display text-lg text-obsidian">
                Ribbon · Wire · Yarn
              </dd>
            </div>
            <div>
              <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-ink-muted">
                Signature
              </dt>
              <dd className="mt-1.5 font-display text-lg text-obsidian">
                Cosplay &amp; Custom
              </dd>
            </div>
            <div>
              <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-ink-muted">
                Longevity
              </dt>
              <dd className="mt-1.5 font-display text-lg text-velvet">
                Everlasting Keepsake
              </dd>
            </div>
          </dl>
        </div>

        {/* Asymmetric Visual Composition */}
        <div className="relative lg:col-span-6">
          <div className="collector-frame relative mx-auto max-w-[33rem]">
            {/* Primary Hero Image — LCP candidate: eager + fetchpriority="high" */}
            <div className="relative aspect-[3/4] overflow-hidden bg-blush shadow-[0_24px_60px_-24px_rgba(21,17,18,0.28)]">
              <img
                src="/media/bouquets/sunlit-meadow-wide.jpg"
                alt="Sunlit Meadow Grand handcrafted fuzzy-wire bouquet featuring blue, blush, violet, and cream lilies, tulips, and golden butterflies"
                width={1200}
                height={1600}
                fetchPriority="high"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian/65 via-obsidian/20 to-transparent"
              />
              <div className="absolute inset-x-5 bottom-4 flex items-end justify-between text-ivory">
                <div>
                  <p className="text-[0.62rem] uppercase tracking-[0.26em] text-gold-soft">
                    Featured Work · 01
                  </p>
                  <p className="font-display text-xl leading-tight">
                    Sunlit Meadow Grand
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[0.65rem] uppercase tracking-[0.2em] text-ivory/90">
                  <Sparkles className="h-3 w-3 text-gold-soft" aria-hidden="true" />
                  Fuzzy Wire
                </span>
              </div>
            </div>

            {/* Overlapping Owner Muse Portrait Cameo */}
            <a
              href="#maker"
              className="group absolute -bottom-7 -left-4 hidden w-36 border-[6px] border-ivory bg-ivory shadow-[0_18px_40px_-16px_rgba(21,17,18,0.38)] sm:block md:-left-10 md:w-44"
              aria-label="Meet the founder and cosplayer behind ZAFRA"
            >
              <div className="aspect-[3/4] overflow-hidden bg-obsidian">
                <img
                  src={muse.src}
                  alt={muse.alt}
                  width={440}
                  height={586}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: muse.objectPosition }}
                />
              </div>
              <div className="flex items-center justify-between px-2 pb-1 pt-2">
                <span className="font-display text-sm italic text-obsidian">
                  The Maker
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-velvet" aria-hidden="true" />
              </div>
            </a>

            {/* Editorial side annotation */}
            <p
              aria-hidden="true"
              className="pointer-events-none absolute -right-7 top-1/2 hidden -translate-y-1/2 rotate-90 text-[0.62rem] uppercase tracking-[0.34em] text-obsidian/45 xl:block"
            >
              Handcrafted · Made To Order
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
