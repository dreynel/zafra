import { useMemo, useState } from 'react';
import { Heart, Search, Sparkles, X } from 'lucide-react';
import { CATEGORY_TABS } from '../data/catalog';
import { useReveal } from '../hooks/useReveal';
import type { BouquetCategory, BouquetItem } from '../types/atelier';

interface CatalogSectionProps {
  bouquets: BouquetItem[];
  activeCategory: 'all' | BouquetCategory;
  onCategoryChange: (cat: 'all' | BouquetCategory) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectBouquet: (item: BouquetItem) => void;
}

const INITIAL_VISIBLE = 12;

export function CatalogSection({
  bouquets,
  activeCategory,
  onCategoryChange,
  savedIds,
  onToggleSave,
  onSelectBouquet,
}: CatalogSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();
  const [search, setSearch] = useState('');
  const [onlyLights, setOnlyLights] = useState(false);
  const [onlyPlush, setOnlyPlush] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bouquets.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (onlyLights && !item.hasLights) return false;
      if (onlyPlush && !item.hasPlush) return false;
      if (q) {
        const hit =
          item.name.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q) ||
          item.palette.some((p) => p.toLowerCase().includes(q)) ||
          item.tags.some((t) => t.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [bouquets, activeCategory, search, onlyLights, onlyPlush]);

  const displayed = showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE);
  const hasMore = filtered.length > INITIAL_VISIBLE;

  const handleTab = (id: 'all' | BouquetCategory) => {
    onCategoryChange(id);
    setShowAll(false);
  };

  return (
    <section
      id="lookbook"
      ref={ref}
      className="reveal bg-ivory py-20 md:py-28"
      data-visible={visible ? 'true' : 'false'}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Heading */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-velvet">
              Curated Archive · {bouquets.length} Pieces
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.03] text-obsidian">
              The <em className="italic font-normal text-velvet">Lookbook</em>
            </h2>
          </div>
          <p className="max-w-md text-[0.9rem] leading-relaxed text-ink-muted">
            Every arrangement shown here was handcrafted by ZAFRA. Save favorites to
            your Inquiry Bag to attach them straight to a custom commission request.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mt-10 flex flex-col gap-5 border-y border-obsidian/12 py-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter bouquets by medium"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
          >
            {CATEGORY_TABS.map((tab) => {
              const count =
                tab.id === 'all'
                  ? bouquets.length
                  : bouquets.filter((b) => b.category === tab.id).length;
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTab(tab.id)}
                  className={`shrink-0 cursor-pointer border px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? 'border-obsidian bg-obsidian text-ivory'
                      : 'border-obsidian/15 bg-transparent text-obsidian/75 hover:border-velvet hover:text-velvet'
                  }`}
                >
                  {tab.label}
                  <span
                    className={`ml-2 text-[0.62rem] ${
                      isActive ? 'text-gold-soft' : 'text-ink-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & Detail Toggles */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-[200px] flex-1 sm:flex-initial">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setShowAll(false);
                }}
                placeholder="Search color or style..."
                aria-label="Search bouquets by name, color, or style"
                className="w-full border border-obsidian/18 bg-ivory-warm py-2 pl-9 pr-8 text-[0.8rem] text-obsidian placeholder:text-ink-muted/70 focus:border-velvet focus:outline-none sm:w-56"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-ink-muted hover:text-velvet"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOnlyLights((v) => !v)}
              aria-pressed={onlyLights}
              className={`cursor-pointer border px-3 py-2 text-[0.68rem] uppercase tracking-[0.14em] transition-colors ${
                onlyLights
                  ? 'border-gold bg-gold/18 text-obsidian'
                  : 'border-obsidian/15 text-ink-muted hover:border-obsidian/40 hover:text-obsidian'
              }`}
            >
              <Sparkles className="mr-1 inline h-3 w-3" aria-hidden="true" />
              Lights
            </button>

            <button
              type="button"
              onClick={() => setOnlyPlush((v) => !v)}
              aria-pressed={onlyPlush}
              className={`cursor-pointer border px-3 py-2 text-[0.68rem] uppercase tracking-[0.14em] transition-colors ${
                onlyPlush
                  ? 'border-velvet bg-velvet/10 text-velvet'
                  : 'border-obsidian/15 text-ink-muted hover:border-obsidian/40 hover:text-obsidian'
              }`}
            >
              Plushie
            </button>
          </div>
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-2xl text-obsidian">
              No bouquets match that filter yet.
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              Try clearing your search or commission a custom colorway below.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                setSearch('');
                setOnlyLights(false);
                setOnlyPlush(false);
              }}
              className="mt-6 cursor-pointer border border-obsidian px-6 py-2.5 text-[0.72rem] uppercase tracking-[0.2em] text-obsidian transition-colors hover:bg-obsidian hover:text-ivory"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            {/* Editorial Gallery Grid */}
            <div className="mt-10 grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {displayed.map((item) => {
                const isSaved = savedIds.includes(item.id);
                return (
                  <article key={item.id} className="group flex flex-col">
                    <div className="relative aspect-[4/5] overflow-hidden bg-blush">
                      <button
                        type="button"
                        onClick={() => onSelectBouquet(item)}
                        className="block h-full w-full cursor-pointer text-left"
                        aria-label={`View details for ${item.name}`}
                      >
                        <img
                          src={item.image}
                          alt={`${item.name} — ${item.categoryLabel} bouquet in ${item.palette.join(', ')}`}
                          loading="lazy"
                          width={640}
                          height={800}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </button>

                      {/* Minimal Top Meta Badges */}
                      {item.featured && (
                        <span className="pointer-events-none absolute left-3 top-3 bg-velvet px-2.5 py-1 text-[0.58rem] font-medium uppercase tracking-[0.2em] text-ivory">
                          Signature
                        </span>
                      )}

                      {/* Save / Bookmark Button */}
                      <button
                        type="button"
                        onClick={() => onToggleSave(item.id)}
                        aria-pressed={isSaved}
                        aria-label={
                          isSaved
                            ? `Remove ${item.name} from Inquiry Bag`
                            : `Save ${item.name} to Inquiry Bag`
                        }
                        className={`absolute right-3 top-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center border transition-colors ${
                          isSaved
                            ? 'border-velvet bg-velvet text-ivory'
                            : 'border-ivory/80 bg-ivory/90 text-obsidian hover:border-velvet hover:text-velvet'
                        }`}
                      >
                        <Heart
                          className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {/* Clean Hairline Caption */}
                    <div className="flex flex-1 flex-col border-b border-obsidian/12 pb-4 pt-4">
                      <div className="flex items-center justify-between gap-2 text-[0.62rem] uppercase tracking-[0.2em] text-ink-muted">
                        <span className="text-velvet">{item.categoryLabel}</span>
                        <span>{item.size}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectBouquet(item)}
                        className="mt-1.5 cursor-pointer text-left font-display text-[1.4rem] leading-snug text-obsidian transition-colors group-hover:text-velvet"
                      >
                        {item.name}
                      </button>

                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="h-2.5 w-2.5 rounded-full border border-obsidian/15"
                            style={{ backgroundColor: item.accentHex }}
                            aria-hidden="true"
                          />
                          <span className="text-[0.72rem] text-ink-muted">
                            {item.palette.slice(0, 2).join(' · ')}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectBouquet(item)}
                          className="cursor-pointer text-[0.66rem] font-medium uppercase tracking-[0.16em] text-obsidian underline decoration-obsidian/25 underline-offset-4 transition-colors hover:text-velvet hover:decoration-velvet"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Expand / Collapse All */}
            {hasMore && (
              <div className="mt-14 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="cursor-pointer border border-obsidian px-9 py-3.5 text-[0.74rem] font-medium uppercase tracking-[0.22em] text-obsidian transition-colors hover:bg-obsidian hover:text-ivory"
                >
                  {showAll
                    ? 'Show Curated Highlights (12)'
                    : `View All ${filtered.length} Creations`}
                </button>
                <p className="text-[0.72rem] text-ink-muted">
                  Showing {displayed.length} of {filtered.length} handcrafted pieces
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
