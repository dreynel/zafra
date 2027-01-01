import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

const MARQUEE_ITEMS = [
  'Satin Ribbon Roses',
  'Fuzzy Wire Blooms',
  'Crochet Tulips',
  'Cosplay & Anime Gifts',
  'Warm Fairy Lights',
  'Money Flower Bouquets',
  'Velvet Noir Wraps',
  'Made to Order',
];

export function MarqueeStrip() {
  const [paused, setPaused] = useState(false);

  const sequence = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="relative flex items-center border-b border-gold/25 bg-obsidian py-3 text-ivory"
      role="region"
      aria-label="ZAFRA floral specialties ticker"
    >
      <div className="marquee-viewport flex-1 overflow-hidden">
        <div
          className="marquee-track items-center gap-10 pr-10"
          data-paused={paused ? 'true' : 'false'}
        >
          {sequence.map((label, i) => (
            <span
              key={`${label}-${i}`}
              className="flex items-center gap-10 whitespace-nowrap text-[0.68rem] uppercase tracking-[0.28em] text-ivory/90"
            >
              <span>{label}</span>
              <span
                aria-hidden="true"
                className="h-1 w-1 rotate-45 bg-gold-soft"
              />
            </span>
          ))}
        </div>
      </div>

      {/* WCAG 2.2.2 Pause / Play control for moving content */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Play scrolling ribbon' : 'Pause scrolling ribbon'}
        className="relative z-10 mr-4 ml-2 inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center border border-ivory/25 bg-obsidian text-gold-soft transition-colors hover:border-gold-soft hover:bg-velvet hover:text-ivory md:mr-6"
      >
        {paused ? (
          <Play className="h-3 w-3" aria-hidden="true" />
        ) : (
          <Pause className="h-3 w-3" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
