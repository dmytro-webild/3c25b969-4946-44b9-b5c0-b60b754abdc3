"use client";

import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import Media from "@/components/kit/Media";
import { useKitMotion } from "@/components/kit/kitMotion";

export type LiquidGlassItem = {
  image: string;
  title: string;
  subtitle?: string;
  alt?: string;
  href?: string;
  category?: string;
  year?: string;
  summary?: string;
  ctaLabel?: string;
};

export type LiquidGlassCarouselProps = {
  label?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  items?: LiquidGlassItem[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: LiquidGlassItem[] = [
  {
    image: "https://img.b2bpic.net/free-photo/closeup-credit-card-smartphone-woman-s-hands_273609-15495.jpg",
    title: "Single-Tap NFC",
    category: "Hardware",
    year: "2026",
    subtitle: "Share contacts and profiles instantly with no app download",
    alt: "Close-up of a smart card tapped against a smartphone",
    href: "#pricing",
  },
];

const MINOR_TICKS_PER_GAP = 4;

const LiquidGlassCarousel = ({
  label = "Showcase",
  title = "Built for Every Tap and Screen",
  mutedTitle = "Every Tap and Screen",
  description = "Explore our featured NFC hardware and web projects designed for instant connection.",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className = "",
}: LiquidGlassCarouselProps) => {
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const pointerStartX = useRef<number | null>(null);
  const total = items.length;

  const goTo = useCallback(
    (nextIndex: number) => {
      if (total <= 1) return;
      const wrapped = ((nextIndex % total) + total) % total;
      if (wrapped === active) return;
      setDirection(nextIndex > active ? 1 : -1);
      setActive(wrapped);
    },
    [active, total]
  );

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (total <= 1) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(total - 1);
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStartX.current = event.clientX;
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const dx = event.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) < 48) return;
    if (dx < 0) goTo(active + 1);
    else goTo(active - 1);
  };

  if (total === 0) return null;

  const current = items[active];
  const prevItem = items[(active - 1 + total) % total];
  const nextItem = items[(active + 1) % total];
  const counterLabel = `${String(active + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  const tickCount = Math.max(1, (total - 1) * (MINOR_TICKS_PER_GAP + 1) + 1);

  return (
    <section
      aria-label={ariaLabel ?? title ?? "Project showcase"}
      onKeyDown={onKeyDown}
      tabIndex={-1}
      className={`relative py-[var(--section-space)] text-foreground outline-none ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="min-w-0 max-w-[44rem]">
            {label && (
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-muted-foreground">
                {label}
              </p>
            )}
            <MutedAccentTitle
              as="h2"
              text={title}
              muted={mutedTitle}
              className="mt-4 text-[length:var(--text-h1)] font-normal leading-[1.03] tracking-[-0.02em]"
            />
            {description && (
              <p className="mt-4 max-w-[42rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground">
                {description}
              </p>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <span
              aria-live="polite"
              className="font-mono text-[0.82rem] tracking-[0.14em] text-foreground tabular-nums"
            >
              {counterLabel}
            </span>
            {total > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous project"
                  onClick={() => goTo(active - 1)}
                  className="grid size-11 place-items-center rounded-full border border-border bg-card text-foreground transition-colors duration-300 hover:border-foreground/30 hover:bg-secondary focus-visible:border-foreground/50 focus-visible:outline-none"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next project"
                  onClick={() => goTo(active + 1)}
                  className="grid size-11 place-items-center rounded-full border border-border bg-card text-foreground transition-colors duration-300 hover:border-foreground/30 hover:bg-secondary focus-visible:border-foreground/50 focus-visible:outline-none"
                >
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>

        <div
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          className="relative mt-[clamp(2rem,4vw,3.25rem)] flex touch-pan-y select-none items-center justify-center gap-5 overflow-hidden"
        >
          {total > 2 && (
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              aria-label={`View previous project: ${prevItem.title}`}
              className="hidden h-[24rem] w-[14%] min-w-0 shrink-0 overflow-hidden rounded-2xl border border-border/70 bg-card/50 opacity-35 transition-opacity duration-300 hover:opacity-60 lg:block"
            >
              <Media
                src={prevItem.image}
                alt={prevItem.alt ?? prevItem.title}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="size-full object-cover saturate-[0.6]"
              />
            </button>
          )}

          <div className="relative w-full max-w-[54rem] min-w-0 flex-1 overflow-hidden rounded-2xl border border-border bg-card">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={`${current.title}-${active}`}
                initial={reduce ? false : { opacity: 0, x: direction * 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: direction * -28 }}
                transition={{ duration: Math.min(base, 0.48), ease }}
                className="flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-background">
                  <Media
                    src={current.image}
                    alt={current.alt ?? current.title}
                    decoding="async"
                    draggable={false}
                    className="size-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card via-card/15 to-transparent"
                  />
                  <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2 sm:left-6 sm:top-6">
                    {current.category && (
                      <span className="rounded-full border border-white/20 bg-background/75 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-foreground backdrop-blur-md">
                        {current.category}
                      </span>
                    )}
                    {current.year && (
                      <span className="rounded-full border border-white/20 bg-background/75 px-3 py-1 font-mono text-[0.68rem] tracking-[0.12em] text-foreground/85 tabular-nums backdrop-blur-md">
                        {current.year}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-end sm:p-8">
                  <div className="min-w-0">
                    <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted-foreground tabular-nums">
                      Project {String(active + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 font-serif text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)] font-normal leading-[1.06] tracking-[-0.02em] text-foreground">
                      {current.title}
                    </h3>
                    {(current.summary ?? current.subtitle) && (
                      <p className="mt-2.5 max-w-[46ch] text-pretty text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
                        {current.summary ?? current.subtitle}
                      </p>
                    )}
                  </div>

                  {current.href && (
                    <a
                      href={current.href}
                      className="btn-primary shrink-0 self-start sm:self-end"
                    >
                      {current.ctaLabel ?? "View project"}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {total > 2 && (
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              aria-label={`View next project: ${nextItem.title}`}
              className="hidden h-[24rem] w-[14%] min-w-0 shrink-0 overflow-hidden rounded-2xl border border-border/70 bg-card/50 opacity-35 transition-opacity duration-300 hover:opacity-60 lg:block"
            >
              <Media
                src={nextItem.image}
                alt={nextItem.alt ?? nextItem.title}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="size-full object-cover saturate-[0.6]"
              />
            </button>
          )}
        </div>

        {total > 1 && (
          <div className="mx-auto mt-8 max-w-[54rem]">
            <div
              role="tablist"
              aria-label="Choose project"
              className="relative flex items-end justify-between gap-1 border-b border-border/80 pb-3"
            >
              {Array.from({ length: tickCount }, (_, tickIdx) => {
                const isMajor = tickIdx % (MINOR_TICKS_PER_GAP + 1) === 0;
                const stopIndex = Math.round(tickIdx / (MINOR_TICKS_PER_GAP + 1));
                const activeTick = active * (MINOR_TICKS_PER_GAP + 1);
                const distance = Math.abs(tickIdx - activeTick);
                const isCurrent = tickIdx === activeTick;
                const isPassed = tickIdx < activeTick;

                if (!isMajor) {
                  return (
                    <span
                      key={`tick-${tickIdx}`}
                      aria-hidden="true"
                      className={`w-px rounded-full transition-all duration-300 ${
                        distance <= 2
                          ? "h-3.5 bg-foreground/55"
                          : isPassed
                            ? "h-2.5 bg-foreground/30"
                            : "h-2 bg-border"
                      }`}
                    />
                  );
                }

                const stopItem = items[stopIndex];
                return (
                  <button
                    key={`stop-${stopItem.title}-${stopIndex}`}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`${String(stopIndex + 1).padStart(2, "0")}: ${stopItem.title}`}
                    onClick={() => goTo(stopIndex)}
                    className="group flex flex-col items-center gap-2 focus-visible:outline-none"
                  >
                    <span
                      aria-hidden="true"
                      className={`w-0.5 rounded-full transition-all duration-300 ${
                        isCurrent
                          ? "h-7 bg-foreground"
                          : isPassed
                            ? "h-4 bg-foreground/50 group-hover:bg-foreground/80"
                            : "h-3.5 bg-muted-foreground/45 group-hover:bg-foreground/75"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex items-center justify-between gap-4 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
              <span>{counterLabel}</span>
              <span className="truncate text-foreground/85">{current.title}</span>
              <span className="hidden sm:inline">Arrow keys or click ruler</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default LiquidGlassCarousel;
