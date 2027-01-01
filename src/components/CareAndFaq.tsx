import { Plus } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { FaqItem } from '../types/atelier';

interface CareAndFaqProps {
  faqs: FaqItem[];
}

export function CareAndFaq({ faqs }: CareAndFaqProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="faq"
      ref={ref}
      className="reveal bg-ivory-warm py-20 md:py-24"
      data-visible={visible ? 'true' : 'false'}
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-velvet">
            Care &amp; Commission Guide
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.2rem)] font-medium leading-[1.06] text-obsidian">
            Good to <em className="italic font-normal text-velvet">Know</em>
          </h2>
          <p className="mt-4 text-[0.9rem] leading-relaxed text-ink-muted">
            Everything about lead times, custom character themes, and keeping your
            everlasting bouquet spotless for years.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-obsidian/15 border-y border-obsidian/15">
            {faqs.map((faq) => (
              <details key={faq.id} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[1.45rem] font-medium text-obsidian transition-colors hover:text-velvet [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <Plus
                    className="h-4.5 w-4.5 shrink-0 text-velvet transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 max-w-2xl pb-1 text-[0.91rem] leading-[1.75] text-ink-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
