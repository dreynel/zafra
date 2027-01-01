import { useState } from 'react';
import { Check, Copy, ExternalLink, Send, Sparkles, X } from 'lucide-react';
import {
  ADD_ON_OPTIONS,
  BRAND_INFO,
  OCCASION_OPTIONS,
} from '../data/catalog';
import { useReveal } from '../hooks/useReveal';
import {
  formatInquirySummary,
  submitOrderInquiry,
} from '../services/atelierService';
import type {
  BouquetCategory,
  BouquetItem,
  CustomOrderDraft,
  OrderSubmissionResult,
} from '../types/atelier';

interface CustomOrderSectionProps {
  savedBouquets: BouquetItem[];
  onRemoveSaved: (id: string) => void;
  onClearSaved: () => void;
}

export function CustomOrderSection({
  savedBouquets,
  onRemoveSaved,
  onClearSaved,
}: CustomOrderSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  const [customerName, setCustomerName] = useState('');
  const [contactChannel, setContactChannel] =
    useState<CustomOrderDraft['contactChannel']>('Facebook Messenger');
  const [contactHandle, setContactHandle] = useState('');
  const [occasion, setOccasion] = useState('Birthday');
  const [medium, setMedium] = useState<BouquetCategory | 'mixed'>('fuzzy-wire');
  const [colorPalette, setColorPalette] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [addOns, setAddOns] = useState<string[]>(['Warm Fairy Lights']);
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<OrderSubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [lastSummary, setLastSummary] = useState('');

  const toggleAddOn = (option: string) => {
    setAddOns((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option],
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const draft: CustomOrderDraft = {
      customerName: customerName.trim(),
      contactChannel,
      contactHandle: contactHandle.trim(),
      occasion,
      medium,
      colorPalette: colorPalette.trim(),
      addOns,
      targetDate,
      budgetRange: budgetRange.trim(),
      notes: notes.trim(),
      referencedBouquets: savedBouquets.map((b) => ({ id: b.id, name: b.name })),
    };

    const summary = formatInquirySummary(draft);
    setLastSummary(summary);

    const response = await submitOrderInquiry(draft);
    setResult(response);
    setSubmitting(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(lastSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  return (
    <section
      id="commission"
      ref={ref}
      className="reveal border-b border-obsidian/8 bg-ivory py-20 md:py-28"
      data-visible={visible ? 'true' : 'false'}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-obsidian/12 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-velvet">
              Bespoke Commissions · Frontend Preview
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.03] text-obsidian">
              Compose Your <em className="italic font-normal text-velvet">Bouquet</em>
            </h2>
          </div>
          <p className="max-w-md text-[0.9rem] leading-relaxed text-ink-muted">
            Share your occasion, color palette, or favorite character. Online checkout
            is coming soon — for now, this builds a ready-to-send inquiry summary.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          {/* Form Column */}
          <div className="lg:col-span-8">
            {result ? (
              <div className="border border-gold/50 bg-ivory-warm p-8 md:p-10">
                <div className="flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-velvet">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inquiry Draft Ready</span>
                </div>

                <h3 className="mt-3 font-display text-3xl text-obsidian md:text-4xl">
                  Reference <em className="italic text-velvet">{result.referenceCode}</em>
                </h3>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted">
                  {result.message}
                </p>

                <pre className="mt-6 overflow-x-auto border border-obsidian/12 bg-ivory p-5 font-sans text-[0.82rem] leading-relaxed whitespace-pre-wrap text-obsidian/85">
                  {lastSummary}
                </pre>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center gap-2 bg-obsidian px-6 py-3 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-velvet"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied Summary</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>

                  <a
                    href={BRAND_INFO.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-obsidian/25 px-6 py-3 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-obsidian transition-colors hover:border-velvet hover:text-velvet"
                  >
                    <span>Message on Facebook</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setResult(null);
                      onClearSaved();
                    }}
                    className="cursor-pointer px-4 py-3 text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted underline underline-offset-4 hover:text-velvet"
                  >
                    Start New Draft
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Attached Saved Pieces from Inquiry Bag */}
                {savedBouquets.length > 0 && (
                  <div className="border border-velvet/20 bg-blush/45 p-5">
                    <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-velvet">
                      Attached From Your Inquiry Bag ({savedBouquets.length})
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {savedBouquets.map((item) => (
                        <span
                          key={item.id}
                          className="inline-flex items-center gap-2 border border-obsidian/15 bg-ivory px-3 py-1.5 text-xs text-obsidian"
                        >
                          <img
                            src={item.image}
                            alt=""
                            className="h-5 w-5 object-cover"
                            aria-hidden="true"
                          />
                          <span>{item.name}</span>
                          <button
                            type="button"
                            onClick={() => onRemoveSaved(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="cursor-pointer text-ink-muted hover:text-velvet"
                          >
                            <X className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid gap-7 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[0.66rem] font-medium uppercase tracking-[0.22em] text-obsidian">
                      Your Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Mikaela Santos"
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent pb-2.5 text-[0.94rem] text-obsidian placeholder:text-ink-muted/60 focus:border-velvet focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[0.66rem] font-medium uppercase tracking-[0.22em] text-obsidian">
                      Preferred Channel
                    </span>
                    <select
                      value={contactChannel}
                      onChange={(e) =>
                        setContactChannel(
                          e.target.value as CustomOrderDraft['contactChannel'],
                        )
                      }
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent pb-2.5 text-[0.94rem] text-obsidian focus:border-velvet focus:outline-none"
                    >
                      <option value="Facebook Messenger">Facebook Messenger</option>
                      <option value="Instagram DM">Instagram DM</option>
                      <option value="SMS / Call">SMS / Call</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-[0.66rem] font-medium uppercase tracking-[0.22em] text-obsidian">
                      Handle or Mobile (optional)
                    </span>
                    <input
                      type="text"
                      value={contactHandle}
                      onChange={(e) => setContactHandle(e.target.value)}
                      placeholder="@username or 09XX..."
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent pb-2.5 text-[0.94rem] text-obsidian placeholder:text-ink-muted/60 focus:border-velvet focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[0.66rem] font-medium uppercase tracking-[0.22em] text-obsidian">
                      Occasion
                    </span>
                    <select
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent pb-2.5 text-[0.94rem] text-obsidian focus:border-velvet focus:outline-none"
                    >
                      {OCCASION_OPTIONS.map((occ) => (
                        <option key={occ} value={occ}>
                          {occ}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-[0.66rem] font-medium uppercase tracking-[0.22em] text-obsidian">
                      Preferred Medium
                    </span>
                    <select
                      value={medium}
                      onChange={(e) =>
                        setMedium(e.target.value as BouquetCategory | 'mixed')
                      }
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent pb-2.5 text-[0.94rem] text-obsidian focus:border-velvet focus:outline-none"
                    >
                      <option value="fuzzy-wire">Fuzzy Wire Blooms</option>
                      <option value="satin-ribbon">Satin Ribbon Roses</option>
                      <option value="crochet">Crochet Tulips</option>
                      <option value="bespoke">Cosplay / Anime / Money Bouquet</option>
                      <option value="mixed">Mixed Custom Styling</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-[0.66rem] font-medium uppercase tracking-[0.22em] text-obsidian">
                      Color Palette or Character Theme
                    </span>
                    <input
                      type="text"
                      value={colorPalette}
                      onChange={(e) => setColorPalette(e.target.value)}
                      placeholder="e.g. Crimson & obsidian, or Gojo / Chopper theme"
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent pb-2.5 text-[0.94rem] text-obsidian placeholder:text-ink-muted/60 focus:border-velvet focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[0.66rem] font-medium uppercase tracking-[0.22em] text-obsidian">
                      Target Date
                    </span>
                    <input
                      type="date"
                      value={targetDate}
                      onChange={(e) => setTargetDate(e.target.value)}
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent pb-2.5 text-[0.94rem] text-obsidian focus:border-velvet focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[0.66rem] font-medium uppercase tracking-[0.22em] text-obsidian">
                      Estimated Budget (optional)
                    </span>
                    <input
                      type="text"
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      placeholder="e.g. ₱500 – ₱1,500"
                      className="mt-2 w-full border-b border-obsidian/25 bg-transparent pb-2.5 text-[0.94rem] text-obsidian placeholder:text-ink-muted/60 focus:border-velvet focus:outline-none"
                    />
                  </label>
                </div>

                {/* Add-ons */}
                <div>
                  <span className="text-[0.66rem] font-medium uppercase tracking-[0.22em] text-obsidian">
                    Signature Add-Ons
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {ADD_ON_OPTIONS.map((opt) => {
                      const active = addOns.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => toggleAddOn(opt)}
                          aria-pressed={active}
                          className={`cursor-pointer border px-3.5 py-2 text-[0.74rem] transition-colors ${
                            active
                              ? 'border-velvet bg-velvet text-ivory'
                              : 'border-obsidian/18 bg-transparent text-obsidian/80 hover:border-velvet hover:text-velvet'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Notes */}
                <label className="block">
                  <span className="text-[0.66rem] font-medium uppercase tracking-[0.22em] text-obsidian">
                    Personal Note or Special Instructions
                  </span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Mention wrap colors, dedication card wording, bill denominations, or plushie details..."
                    className="mt-2 w-full resize-y border border-obsidian/18 bg-ivory-warm p-3.5 text-[0.92rem] text-obsidian placeholder:text-ink-muted/65 focus:border-velvet focus:outline-none"
                  />
                </label>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex cursor-pointer items-center gap-2.5 bg-obsidian px-8 py-4 text-[0.74rem] font-medium uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-velvet disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {submitting ? 'Preparing Draft...' : 'Prepare Inquiry Summary'}
                    </span>
                  </button>
                  <p className="text-xs text-ink-muted">
                    Design preview only — no payment or server upload required yet.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right Sidebar: Authentic Facebook QR Card */}
          <aside className="lg:col-span-4">
            <div className="collector-frame sticky top-28 border border-obsidian/12 bg-ivory-warm p-7 text-center">
              <p className="text-[0.64rem] font-medium uppercase tracking-[0.26em] text-velvet">
                Direct Ordering Channel
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium text-obsidian">
                Scan to Message ZAFRA
              </h3>
              <p className="mt-2 text-[0.83rem] leading-relaxed text-ink-muted">
                Prefer ordering directly on Facebook? Scan our page QR code to inquire
                about lead times, quotes, and custom themes.
              </p>

              <div className="mx-auto mt-6 w-48 border border-obsidian/12 bg-white p-2.5 shadow-sm">
                <img
                  src={BRAND_INFO.qrCodeImage}
                  alt="QR code for ZAFRA Creation and Bouquet Facebook page"
                  loading="lazy"
                  width={200}
                  height={200}
                  className="aspect-square w-full object-contain"
                />
              </div>

              <p className="mt-4 font-display text-lg text-obsidian">
                {BRAND_INFO.facebookHandle}
              </p>
              <p className="mt-1 text-[0.72rem] text-ink-muted">
                {BRAND_INFO.locationNote}
              </p>

              <a
                href={BRAND_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 border border-obsidian bg-transparent px-5 py-3 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-obsidian transition-colors hover:bg-obsidian hover:text-ivory"
              >
                <span>Open Facebook Page</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <div className="mt-6 border-t border-obsidian/10 pt-4 text-left text-[0.72rem] leading-relaxed text-ink-muted">
                <span className="font-medium uppercase tracking-[0.14em] text-sage">
                  Backend Ready ·{' '}
                </span>
                Typed API adapter isolated in{' '}
                <code className="bg-blush px-1 py-0.5 text-[0.68rem] text-obsidian">
                  src/services/atelierService.ts
                </code>{' '}
                for seamless future database &amp; checkout wiring.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
