import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Heart, Sparkles, X } from 'lucide-react';
import { useDialogLightDismiss } from '../hooks/useReveal';
import type { BouquetItem } from '../types/atelier';

interface BouquetModalProps {
  bouquet: BouquetItem | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onCommissionStyle: (item: BouquetItem) => void;
  onNavigate: (direction: -1 | 1) => void;
}

export function BouquetModal({
  bouquet,
  isSaved,
  onClose,
  onToggleSave,
  onCommissionStyle,
  onNavigate,
}: BouquetModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useDialogLightDismiss(dialogRef, onClose);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (bouquet && !dialog.open) {
      dialog.showModal();
    } else if (!bouquet && dialog.open) {
      dialog.close();
    }
  }, [bouquet]);

  useEffect(() => {
    if (!bouquet) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') onNavigate(-1);
      if (e.key === 'ArrowRight') onNavigate(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [bouquet, onNavigate]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="bouquet-modal-title"
      className="w-[min(94vw,58rem)] overflow-hidden border border-gold/35 bg-ivory shadow-[0_24px_80px_-16px_rgba(21,17,18,0.5)]"
    >
      {bouquet && (
        <div className="grid max-h-[88svh] overflow-y-auto md:grid-cols-12">
          {/* Image Column */}
          <div className="relative bg-blush md:col-span-6">
            <div className="aspect-[4/5] w-full md:aspect-auto md:h-full">
              <img
                src={bouquet.image}
                alt={bouquet.name}
                fetchPriority="low"
                width={800}
                height={1000}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => onNavigate(-1)}
                aria-label="Previous bouquet"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-ivory/70 bg-obsidian/65 text-ivory backdrop-blur-xs transition-colors hover:bg-velvet"
              >
                <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate(1)}
                aria-label="Next bouquet"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-ivory/70 bg-obsidian/65 text-ivory backdrop-blur-xs transition-colors hover:bg-velvet"
              >
                <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Details Column */}
          <div className="relative flex flex-col justify-between p-7 md:col-span-6 md:p-9">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close bouquet details"
              autoFocus
              className="absolute right-5 top-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-obsidian/15 text-obsidian transition-colors hover:border-velvet hover:text-velvet"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div>
              <div className="flex items-center gap-2 pr-10 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-velvet">
                <span>{bouquet.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="text-ink-muted">{bouquet.size}</span>
              </div>

              <h1
                id="bouquet-modal-title"
                className="mt-3 pr-8 font-display text-3xl font-medium leading-tight text-obsidian md:text-[2.3rem]"
              >
                {bouquet.name}
              </h1>

              <p className="mt-2 font-display text-lg italic text-gold">
                {bouquet.priceLabel} · Made to order
              </p>

              <p className="mt-5 text-[0.92rem] leading-relaxed text-ink-muted">
                {bouquet.description}
              </p>

              {/* Palette */}
              <div className="mt-6 border-t border-obsidian/10 pt-5">
                <p className="text-[0.64rem] font-medium uppercase tracking-[0.22em] text-obsidian">
                  Color Story
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {bouquet.palette.map((tone) => (
                    <span
                      key={tone}
                      className="border border-obsidian/15 bg-ivory-warm px-3 py-1 text-[0.72rem] text-obsidian/85"
                    >
                      {tone}
                    </span>
                  ))}
                </div>
              </div>

              {/* Materials */}
              <div className="mt-6 border-t border-obsidian/10 pt-5">
                <p className="text-[0.64rem] font-medium uppercase tracking-[0.22em] text-obsidian">
                  Craft Details
                </p>
                <ul className="mt-2.5 space-y-1.5 text-[0.86rem] text-ink-muted">
                  {bouquet.materials.map((mat) => (
                    <li key={mat} className="flex items-start gap-2.5">
                      <Sparkles
                        className="mt-1 h-3 w-3 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <span>{mat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  dialogRef.current?.close();
                  onCommissionStyle(bouquet);
                }}
                className="flex-1 cursor-pointer bg-obsidian px-5 py-3.5 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-velvet"
              >
                Request This Style
              </button>

              <button
                type="button"
                onClick={() => onToggleSave(bouquet.id)}
                aria-pressed={isSaved}
                className={`inline-flex cursor-pointer items-center justify-center gap-2 border px-5 py-3.5 text-[0.72rem] font-medium uppercase tracking-[0.18em] transition-colors ${
                  isSaved
                    ? 'border-velvet bg-velvet text-ivory'
                    : 'border-obsidian/25 text-obsidian hover:border-velvet hover:text-velvet'
                }`}
              >
                <Heart
                  className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`}
                  aria-hidden="true"
                />
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
