import { useCallback, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import Media from "@/components/kit/Media";
import { useKitMotion } from "@/components/kit/kitMotion";

type Testimonial = {
  quote: string;
  name: string;
  role?: string;
  metric?: string;
  imageSrc: string;
  imageAlt?: string;
  caseStudyLabel?: string;
  caseStudyHref?: string;
};

type TestimonialGlassSliderProps = {
  label?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  items?: Testimonial[];
  ariaLabel?: string;
  className?: string;
};

const defaultItems: Testimonial[] = [
  {
    quote: "Replacing paper cards with one smart tap transformed how quickly new clients save our details and get in touch.",
    name: "Rohan Sharma",
    role: "Owner, Studio North",
    imageSrc: "https://img.b2bpic.net/free-photo/businessman-posing-cafe_1157-45700.jpg?_wi=1",
    imageAlt: "Portrait of a business owner",
  },
];

const TestimonialGlassSlider = ({
  label = "Client Perspectives",
  title = "Trusted in Every Handshake",
  mutedTitle = "Every Handshake",
  description = "Short notes from teams using smart NFC cards and custom web builds to connect faster.",
  items = defaultItems,
  ariaLabel,
  className = "",
}: TestimonialGlassSliderProps) => {
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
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
    }
  };

  if (total === 0) return null;

  const current = items[active];
  const progress = ((active + 1) / total) * 100;

  return (
    <section
      aria-label={ariaLabel ?? title ?? "Testimonials"}
      onKeyDown={onKeyDown}
      tabIndex={-1}
      className={`relative py-[var(--section-space)] text-foreground outline-none ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-[40rem]">
            {label && (
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-muted-foreground">
                {label}
              </p>
            )}
            {title && (
              <MutedAccentTitle
                as="h2"
                text={title}
                muted={mutedTitle}
                className="mt-4 text-[length:var(--text-h1)] font-normal leading-[1.03] tracking-[-0.02em]"
              />
            )}
          </div>
          {description && (
            <p className="max-w-[26rem] text-pretty text-[length:var(--text-body)] leading-[1.55] text-muted-foreground lg:text-right">
              {description}
            </p>
          )}
        </div>

        <div className="mx-auto mt-[clamp(2rem,4vw,3.25rem)] max-w-[60rem]">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_10%,transparent)_0%,transparent_70%)]"
            />

            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={`${current.name}-${active}`}
                initial={reduce ? false : { opacity: 0, y: direction * 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: direction * -12 }}
                transition={{ duration: Math.min(base, 0.42), ease }}
                className="relative flex min-h-[19rem] flex-col justify-between gap-10 sm:min-h-[21rem]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <Media
                      src={current.imageSrc}
                      alt={current.imageAlt ?? current.name}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="size-12 shrink-0 rounded-full border border-border object-cover sm:size-14"
                    />
                    <span
                      aria-live="polite"
                      className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-muted-foreground tabular-nums"
                    >
                      {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                    </span>
                  </div>

                  {current.caseStudyHref && (
                    <a
                      href={current.caseStudyHref}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-background/80 px-3.5 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-foreground/90 transition-colors duration-300 hover:border-foreground/30 hover:text-foreground"
                    >
                      {current.caseStudyLabel ?? "Read case study"}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>

                <blockquote className="max-w-[34ch] text-pretty font-serif text-[clamp(1.65rem,1.25rem+1.6vw,2.65rem)] font-normal leading-[1.2] tracking-[-0.015em] text-foreground">
                  “{current.quote}”
                </blockquote>

                <div className="flex flex-col gap-6 border-t border-border/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="truncate text-[length:var(--text-body)] font-medium text-foreground">
                      {current.name}
                    </p>
                    {current.role && (
                      <p className="mt-0.5 truncate font-mono text-[0.72rem] uppercase tracking-[0.1em] text-muted-foreground">
                        {current.role}
                      </p>
                    )}
                  </div>

                  {total > 1 && (
                    <div className="flex items-center gap-4">
                      <div
                        role="progressbar"
                        aria-label="Testimonial progress"
                        aria-valuemin={1}
                        aria-valuemax={total}
                        aria-valuenow={active + 1}
                        className="h-[2px] w-24 overflow-hidden rounded-full bg-foreground/15 sm:w-36"
                      >
                        <motion.div
                          className="h-full origin-left bg-foreground"
                          initial={false}
                          animate={{ scaleX: progress / 100 }}
                          transition={{ duration: reduce ? 0 : 0.4, ease }}
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label="Previous testimonial"
                          onClick={() => goTo(active - 1)}
                          className="grid size-10 place-items-center rounded-full border border-border bg-background/80 text-foreground transition-colors duration-300 hover:border-foreground/30 hover:bg-secondary focus-visible:border-foreground/50 focus-visible:outline-none"
                        >
                          <ArrowLeft size={15} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next testimonial"
                          onClick={() => goTo(active + 1)}
                          className="grid size-10 place-items-center rounded-full border border-border bg-background/80 text-foreground transition-colors duration-300 hover:border-foreground/30 hover:bg-secondary focus-visible:border-foreground/50 focus-visible:outline-none"
                        >
                          <ArrowRight size={15} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialGlassSlider;
