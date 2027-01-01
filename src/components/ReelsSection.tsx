import { useRef, useState } from 'react';
import { Film, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { StudioReel } from '../types/atelier';

interface ReelsSectionProps {
  reels: StudioReel[];
}

export function ReelsSection({ reels }: ReelsSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mutedMap, setMutedMap] = useState<Record<string, boolean>>({});
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const togglePlay = (id: string) => {
    const target = videoRefs.current[id];
    if (!target) return;

    if (target.paused) {
      // Pause any other playing reel so audio never overlaps
      Object.entries(videoRefs.current).forEach(([key, vid]) => {
        if (key !== id && vid && !vid.paused) vid.pause();
      });
      target.play().catch(() => {});
      setActiveId(id);
    } else {
      target.pause();
      setActiveId((prev) => (prev === id ? null : prev));
    }
  };

  const toggleMute = (id: string) => {
    const target = videoRefs.current[id];
    if (!target) return;
    const nextMuted = !target.muted;
    target.muted = nextMuted;
    setMutedMap((prev) => ({ ...prev, [id]: nextMuted }));
  };

  return (
    <section
      id="reels"
      ref={ref}
      className="reveal relative overflow-x-clip border-y border-gold/25 bg-obsidian py-20 text-ivory md:py-28"
      data-visible={visible ? 'true' : 'false'}
    >
      {/* Subtle crimson ambient glow — restrained, zero rainbow neon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-velvet/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-sage/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-ivory/15 pb-10 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.28em] text-gold-soft">
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              In Motion · From the Studio
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.03] text-ivory">
              Atelier <em className="italic font-normal text-gold-soft">Reels</em>
            </h2>
          </div>
          <p className="max-w-md text-[0.92rem] leading-relaxed text-ivory/75">
            See scale, silk shimmer, and hand-sculpted movement in daylight — filmed
            directly at the ZAFRA studio and pop-up booth.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {reels.map((reel, idx) => {
            const isPlaying = activeId === reel.id;
            const isMuted = mutedMap[reel.id] ?? true;

            return (
              <article key={reel.id} className="group flex flex-col">
                <div className="relative aspect-[9/16] w-full overflow-hidden border border-ivory/12 bg-obsidian-soft">
                  {/* Below-the-fold lazy video with explicit dimensions per Modern Web Guidance */}
                  <video
                    ref={(el) => {
                      videoRefs.current[reel.id] = el;
                    }}
                    src={reel.videoSrc}
                    poster={reel.posterSrc}
                    width={360}
                    height={640}
                    muted={isMuted}
                    loop
                    playsInline
                    preload="metadata"
                    {...({ loading: 'lazy' } as Record<string, string>)}
                    onEnded={() => setActiveId((prev) => (prev === reel.id ? null : prev))}
                    className="h-full w-full object-cover"
                  />

                  {/* Subtle dark vignette for legible controls */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/10 to-obsidian/30 transition-opacity duration-300 ${
                      isPlaying ? 'opacity-30' : 'opacity-100'
                    }`}
                  />

                  {/* Top Duration & Number */}
                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between text-[0.64rem] uppercase tracking-[0.22em] text-ivory/90">
                    <span>Reel 0{idx + 1}</span>
                    <span className="border border-ivory/25 bg-obsidian/55 px-2 py-0.5 backdrop-blur-xs">
                      {reel.durationLabel}
                    </span>
                  </div>

                  {/* Center Play / Pause Button */}
                  <button
                    type="button"
                    onClick={() => togglePlay(reel.id)}
                    aria-label={isPlaying ? `Pause ${reel.title}` : `Play ${reel.title}`}
                    className={`absolute left-1/2 top-1/2 inline-flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gold-soft/75 bg-obsidian/65 text-ivory backdrop-blur-xs transition-all duration-300 hover:scale-105 hover:bg-velvet ${
                      isPlaying ? 'opacity-0 group-hover:opacity-100 focus-visible:opacity-100' : 'opacity-100'
                    }`}
                  >
                    {isPlaying ? (
                      <Pause className="h-6 w-6" aria-hidden="true" />
                    ) : (
                      <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                    )}
                  </button>

                  {/* Bottom Mute Toggle */}
                  <div className="absolute bottom-4 right-4">
                    <button
                      type="button"
                      onClick={() => toggleMute(reel.id)}
                      aria-label={isMuted ? `Unmute ${reel.title}` : `Mute ${reel.title}`}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-ivory/25 bg-obsidian/65 text-ivory/90 backdrop-blur-xs transition-colors hover:border-gold-soft hover:text-gold-soft"
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="border-b border-ivory/15 pb-5 pt-5">
                  <h3 className="font-display text-2xl font-medium text-ivory">
                    {reel.title}
                  </h3>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-ivory/70">
                    {reel.caption}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
