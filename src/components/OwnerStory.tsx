import { OWNER_PORTRAITS } from '../data/catalog';
import { useReveal } from '../hooks/useReveal';

const CRAFT_PILLARS = [
  {
    title: 'Color Storytelling',
    detail:
      'Trained through cosplay palettes and costume styling, every bouquet balances primary tone, silk undertone, and metallic trim.',
  },
  {
    title: 'Theatrical Layering',
    detail:
      'Pleated ruffles, newsprint inserts, shimmering tulle skirts, and delicate butterfly accents turn paper wrapping into silhouette art.',
  },
  {
    title: 'Character & Heart',
    detail:
      'From crimson gothic roses to anime birthday boxes with plush companions, every commission is wrapped to feel unmistakably personal.',
  },
];

export function OwnerStory() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="maker"
      ref={ref}
      className="reveal atelier-grain border-b border-obsidian/8 bg-blush/55 py-20 md:py-28"
      data-visible={visible ? 'true' : 'false'}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Owner Triptych inspired by collector print cards */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 md:gap-5">
              {/* Primary Portrait (Crimson Top — sets brand signature hue) */}
              <figure className="collector-frame col-span-7 mt-0">
                <div className="aspect-[3/4] overflow-hidden bg-obsidian shadow-[0_20px_50px_-24px_rgba(21,17,18,0.35)]">
                  <img
                    src={OWNER_PORTRAITS[0].src}
                    alt={OWNER_PORTRAITS[0].alt}
                    loading="lazy"
                    width={600}
                    height={800}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: OWNER_PORTRAITS[0].objectPosition }}
                  />
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between text-[0.66rem] uppercase tracking-[0.22em] text-obsidian/75">
                  <span>{OWNER_PORTRAITS[0].label}</span>
                  <span className="text-velvet">01</span>
                </figcaption>
              </figure>

              {/* Stacked Secondary Portraits */}
              <div className="col-span-5 flex flex-col gap-4 pt-8 md:gap-5">
                <figure>
                  <div className="aspect-square overflow-hidden bg-obsidian">
                    <img
                      src={OWNER_PORTRAITS[1].src}
                      alt={OWNER_PORTRAITS[1].alt}
                      loading="lazy"
                      width={500}
                      height={500}
                      className="h-full w-full object-cover"
                      style={{ objectPosition: OWNER_PORTRAITS[1].objectPosition }}
                    />
                  </div>
                  <figcaption className="mt-2 flex items-center justify-between text-[0.62rem] uppercase tracking-[0.2em] text-obsidian/75">
                    <span>{OWNER_PORTRAITS[1].label}</span>
                    <span className="text-velvet">02</span>
                  </figcaption>
                </figure>

                <figure>
                  <div className="aspect-[4/5] overflow-hidden bg-obsidian">
                    <img
                      src={OWNER_PORTRAITS[2].src}
                      alt={OWNER_PORTRAITS[2].alt}
                      loading="lazy"
                      width={500}
                      height={625}
                      className="h-full w-full object-cover"
                      style={{ objectPosition: OWNER_PORTRAITS[2].objectPosition }}
                    />
                  </div>
                  <figcaption className="mt-2 flex items-center justify-between text-[0.62rem] uppercase tracking-[0.2em] text-obsidian/75">
                    <span>{OWNER_PORTRAITS[2].label}</span>
                    <span className="text-velvet">03</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>

          {/* Editorial Bio Copy */}
          <div className="lg:col-span-6 lg:pl-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-velvet" aria-hidden="true" />
              <p className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-velvet">
                Behind Every Ribbon &amp; Stitch
              </p>
            </div>

            <h2 className="mt-4 font-display text-[clamp(2.3rem,4.6vw,3.85rem)] font-medium leading-[1.03] text-obsidian">
              Where floral craft meets{' '}
              <em className="italic font-normal text-velvet">cosplay artistry.</em>
            </h2>

            <p className="mt-6 text-[0.96rem] leading-[1.8] text-obsidian/80">
              ZAFRA Creation &amp; Bouquet was born from the same eye for detail that
              shapes a memorable cosplay: draped textures, dramatic crimson-and-noir
              contrasts, delicate gold jewelry notes, and a soft romantic finish that
              feels lifted straight from a storybook frame.
            </p>

            <p className="mt-4 text-[0.94rem] leading-[1.8] text-ink-muted">
              Whether you are gifting a single café satin rose, commissioning a glowing
              fuzzy-wire lily garden, or surprising an anime fan with a character plush
              bouquet, every petal is shaped by hand so the memory never fades.
            </p>

            <div className="hairline-rule my-8" aria-hidden="true" />

            <div className="grid gap-6 sm:grid-cols-3">
              {CRAFT_PILLARS.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="font-display text-xl font-medium text-obsidian">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[0.83rem] leading-relaxed text-ink-muted">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
