import { ArrowUpRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { BouquetCategory, CollectionOverview } from '../types/atelier';

interface CollectionsIntroProps {
  collections: CollectionOverview[];
  onSelectCategory: (category: BouquetCategory) => void;
}

export function CollectionsIntro({
  collections,
  onSelectCategory,
}: CollectionsIntroProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  const handleChoose = (category: BouquetCategory) => {
    onSelectCategory(category);
    document.getElementById('lookbook')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="collections"
      ref={ref}
      className="reveal border-b border-obsidian/8 bg-ivory-warm py-20 md:py-28"
      data-visible={visible ? 'true' : 'false'}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-obsidian/12 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-velvet">
              Four Handcrafted Mediums
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.7rem)] font-medium leading-[1.03] text-obsidian">
              The Atelier <em className="italic font-normal text-velvet">Chapters</em>
            </h2>
          </div>
          <p className="max-w-md text-[0.94rem] leading-relaxed text-ink-muted">
            Each medium carries its own texture, silhouette, and mood — from velvety
            satin roses to character-inspired anime commissions.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((col, idx) => (
            <button
              key={col.id}
              type="button"
              onClick={() => handleChoose(col.id)}
              className={`group flex cursor-pointer flex-col text-left transition-transform duration-300 ${
                idx % 2 === 1 ? 'lg:mt-8' : ''
              }`}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-blush">
                <img
                  src={col.coverImage}
                  alt={`${col.title} ${col.italicWord} collection`}
                  loading="lazy"
                  width={600}
                  height={800}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-obsidian/0 transition-colors duration-300 group-hover:bg-obsidian/12"
                />
                <span className="absolute left-3.5 top-3.5 bg-ivory/92 px-2.5 py-1 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-obsidian">
                  {col.index} · {col.pieceCount} works
                </span>
              </div>

              <div className="flex flex-1 flex-col border-b border-obsidian/15 pb-5 pt-5 transition-colors group-hover:border-velvet">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-[1.65rem] leading-tight text-obsidian transition-colors group-hover:text-velvet">
                    {col.title} <em className="italic font-normal">{col.italicWord}</em>
                  </h3>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-obsidian/50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-velvet"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-velvet">
                  {col.subtitle}
                </p>
                <p className="mt-3 text-[0.87rem] leading-relaxed text-ink-muted">
                  {col.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
