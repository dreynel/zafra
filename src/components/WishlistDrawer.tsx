import { useEffect, useRef } from 'react';
import { ArrowRight, ShoppingBag, Sparkles, Trash2, X } from 'lucide-react';
import { useDialogLightDismiss } from '../hooks/useReveal';
import type { BouquetItem } from '../types/atelier';

interface WishlistDrawerProps {
  open: boolean;
  items: BouquetItem[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onInspect: (item: BouquetItem) => void;
  onProceedToCommission: () => void;
  onBrowseLookbook: () => void;
}

export function WishlistDrawer({
  open,
  items,
  onClose,
  onRemove,
  onClearAll,
  onInspect,
  onProceedToCommission,
  onBrowseLookbook,
}: WishlistDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useDialogLightDismiss(dialogRef, onClose);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="inquiry-bag-title"
      className="drawer-dialog border-l border-gold/35 bg-ivory text-obsidian shadow-[0_24px_80px_-12px_rgba(21,17,18,0.45)]"
    >
      <div className="flex h-full flex-col bg-ivory">
        {/* Delicate Crimson-to-Gold Top Accent Rule */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full shrink-0 bg-gradient-to-r from-velvet via-gold to-velvet"
        />

        {/* Drawer Header */}
        <div className="flex items-start justify-between border-b border-obsidian/12 bg-ivory-warm px-7 py-6">
          <div>
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.26em] text-velvet">
              ZAFRA Selection
            </p>
            <h1
              id="inquiry-bag-title"
              className="mt-1 font-display text-[2rem] font-medium leading-none text-obsidian"
            >
              Inquiry <em className="italic font-normal text-velvet">Bag</em>
            </h1>
            <div className="mt-2.5 flex items-center gap-3 text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">
              <span className="tabular-nums">
                {items.length} {items.length === 1 ? 'saved piece' : 'saved pieces'}
              </span>
              {items.length > 0 && (
                <>
                  <span aria-hidden="true" className="text-obsidian/25">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={onClearAll}
                    className="cursor-pointer text-ink-muted underline decoration-obsidian/25 underline-offset-4 transition-colors hover:text-velvet hover:decoration-velvet"
                  >
                    Clear all
                  </button>
                </>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close inquiry bag"
            autoFocus
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-obsidian/18 bg-ivory text-obsidian transition-colors hover:border-velvet hover:bg-velvet hover:text-ivory"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-7 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-4 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/45 bg-blush/70 text-velvet">
                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-5 font-display text-[1.75rem] leading-tight text-obsidian">
                Your bag is quiet right now.
              </p>
              <p className="mt-2.5 max-w-[17rem] text-[0.86rem] leading-relaxed text-ink-muted">
                Tap the heart icon on any bouquet in the lookbook to collect references
                for your custom commission.
              </p>
              <button
                type="button"
                onClick={() => {
                  dialogRef.current?.close();
                  onBrowseLookbook();
                }}
                className="mt-7 inline-flex cursor-pointer items-center gap-2 border border-obsidian/25 bg-transparent px-6 py-2.5 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-obsidian transition-colors hover:border-velvet hover:bg-velvet hover:text-ivory"
              >
                <span>Browse Lookbook</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-obsidian/12">
              {items.map((item, idx) => (
                <li key={item.id} className="flex gap-4 py-5 first:pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      dialogRef.current?.close();
                      onInspect(item);
                    }}
                    className="group relative h-28 w-[5.5rem] shrink-0 cursor-pointer overflow-hidden border border-obsidian/10 bg-blush"
                    aria-label={`Inspect ${item.name}`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      width={88}
                      height={112}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-1.5 top-1.5 bg-ivory/92 px-1.5 py-0.5 text-[0.55rem] font-medium tabular-nums text-obsidian">
                      0{idx + 1}
                    </span>
                  </button>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[0.6rem] font-medium uppercase tracking-[0.18em]">
                        <span className="text-velvet">{item.categoryLabel}</span>
                        <span className="text-ink-muted">{item.size}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          dialogRef.current?.close();
                          onInspect(item);
                        }}
                        className="mt-1 block cursor-pointer text-left font-display text-[1.32rem] leading-snug text-obsidian transition-colors hover:text-velvet"
                      >
                        {item.name}
                      </button>

                      <div className="mt-1.5 flex items-center gap-1.5 text-[0.73rem] text-ink-muted">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full border border-obsidian/15"
                          style={{ backgroundColor: item.accentHex }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{item.palette.join(' · ')}</span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-obsidian/8 pt-2.5">
                      <span className="inline-flex items-center gap-1 text-[0.62rem] uppercase tracking-[0.14em] text-gold">
                        <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                        {item.priceLabel}
                      </span>

                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="inline-flex cursor-pointer items-center gap-1 text-[0.65rem] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-velvet"
                      >
                        <Trash2 className="h-3 w-3" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="border-t border-obsidian/12 bg-ivory-warm px-7 py-6">
          <button
            type="button"
            onClick={() => {
              dialogRef.current?.close();
              onProceedToCommission();
            }}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 bg-obsidian px-5 py-4 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-velvet"
          >
            <span>
              {items.length > 0
                ? `Draft Commission (${items.length})`
                : 'Go to Custom Commission'}
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <p className="mt-3 text-center text-[0.68rem] tracking-wide text-ink-muted">
            Design preview mode · Final quote confirmed on inquiry
          </p>
        </div>
      </div>
    </dialog>
  );
}
