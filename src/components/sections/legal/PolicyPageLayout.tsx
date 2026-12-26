import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  FileText,
  Globe,
  Headphones,
  Scale,
  ShieldCheck,
  Sparkle,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import FluidPanel from "@/components/kit/FluidPanel";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

export type PolicyIconName =
  | "clock"
  | "headphones"
  | "wrench"
  | "shield"
  | "globe"
  | "scale"
  | "file";

export type PolicyHighlight = {
  icon: PolicyIconName;
  title: string;
  description: string;
};

export type PolicySection = {
  id: string;
  title: string;
  paragraphs: string[];
  points?: string[];
  note?: string;
};

export type PolicyCard = {
  title: string;
  description: string;
  primaryLink: { text: string; to: string };
  secondaryLink: { text: string; to: string };
  seed?: number;
};

type PolicyPageLayoutProps = {
  sectionPrefix: string;
  badge: string;
  title: string;
  mutedTitle: string;
  description: string;
  meta: string[];
  highlights: PolicyHighlight[];
  sections: PolicySection[];
  contactCard: PolicyCard;
};

const ICONS: Record<PolicyIconName, LucideIcon> = {
  clock: Clock,
  headphones: Headphones,
  wrench: Wrench,
  shield: ShieldCheck,
  globe: Globe,
  scale: Scale,
  file: FileText,
};

export default function PolicyPageLayout({
  sectionPrefix,
  badge,
  title,
  mutedTitle,
  description,
  meta,
  highlights,
  sections,
  contactCard,
}: PolicyPageLayoutProps) {
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();
  const lenis = useLenis();
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );
    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    setActiveId(id);
    if (lenis && !reduce) {
      lenis.scrollTo(el, { offset: -104 });
    } else {
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  };

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  const renderContactCard = (className: string) => (
    <div className={className}>
      <FluidPanel
        seed={contactCard.seed ?? 95}
        className="flex items-center justify-center rounded-[var(--radius-card)] p-4"
      >
        <div className="w-full rounded-[var(--radius)] border border-white/15 bg-black/35 p-5 text-white backdrop-blur-md">
          <h3 className="text-[length:var(--text-h3)] font-medium tracking-[-0.02em]">
            {contactCard.title}
          </h3>
          <p className="mt-2 text-balance text-[length:var(--text-small)] leading-[1.55] text-white/75">
            {contactCard.description}
          </p>
          <div className="mt-5 flex flex-col gap-2.5">
            <Link
              to={contactCard.primaryLink.to}
              className="inline-flex min-h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-button)] bg-white px-4 text-[length:var(--text-small)] font-medium text-black transition-opacity duration-300 hover:opacity-90"
            >
              {contactCard.primaryLink.text}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link
              to={contactCard.secondaryLink.to}
              className="inline-flex min-h-10 w-full items-center justify-center whitespace-nowrap rounded-[var(--radius-button)] border border-white/25 bg-white/10 px-4 text-[length:var(--text-small)] font-medium text-white transition-colors duration-300 hover:bg-white/15"
            >
              {contactCard.secondaryLink.text}
            </Link>
          </div>
        </div>
      </FluidPanel>
    </div>
  );

  return (
    <div className="text-foreground">
      <div
        id={`${sectionPrefix}-hero`}
        data-section={`${sectionPrefix}-hero`}
      >
        <section
          aria-label={badge}
          className="pt-[clamp(7.5rem,11vw,10rem)] pb-[clamp(2.5rem,4vw,3.5rem)]"
        >
          <div className="mx-auto w-[var(--container)]">
            <motion.div {...rise(0)} className="mb-8">
              <Link
                to="/"
                className="btn-link text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                Back to home
              </Link>
            </motion.div>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end lg:gap-12">
              <div className="min-w-0">
                <motion.div
                  {...rise(0.05)}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-[length:var(--text-small)] text-foreground/85"
                >
                  <Sparkle size={12} fill="currentColor" aria-hidden="true" />
                  <p>{badge}</p>
                </motion.div>
                <MutedAccentTitle
                  text={title}
                  muted={mutedTitle}
                  as="h1"
                  className="mt-5 max-w-[18ch] text-[length:var(--text-h1)]"
                />
              </div>
              <div className="min-w-0">
                <motion.p
                  {...rise(0.12)}
                  className="text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground"
                >
                  {description}
                </motion.p>
                {meta.length > 0 && (
                  <motion.ul
                    {...rise(0.18)}
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {meta.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-border bg-card px-3 py-1.5 text-[length:var(--text-label)] text-muted-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </motion.ul>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>

      <div
        id={`${sectionPrefix}-highlights`}
        data-section={`${sectionPrefix}-highlights`}
      >
        <section aria-label={`${badge} overview`} className="pb-[clamp(2.5rem,4vw,4rem)]">
          <div className="mx-auto w-[var(--container)]">
            <div className="grid gap-[var(--gap)] md:grid-cols-3">
              {highlights.map((item, index) => {
                const Icon = ICONS[item.icon];
                const light = index === 0;
                return (
                  <motion.div
                    key={item.title}
                    {...rise(0.08 + index * 0.06)}
                    className="kit-card flex flex-col justify-between gap-6 p-[clamp(1.25rem,2vw,1.75rem)]"
                  >
                    <div
                      aria-hidden="true"
                      className={`grid size-10 place-items-center rounded-lg ${
                        light
                          ? "bg-foreground text-background"
                          : "border border-border bg-secondary text-foreground"
                      }`}
                    >
                      <Icon size={16} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[length:var(--text-h3)] font-medium leading-[1.25] tracking-[-0.02em] text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-balance text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      <div
        id={`${sectionPrefix}-content`}
        data-section={`${sectionPrefix}-content`}
      >
        <section
          aria-label={`${badge} details`}
          className="pb-[var(--section-space)]"
        >
          <div className="mx-auto grid w-[var(--container)] gap-[clamp(1.5rem,3vw,3rem)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-start lg:gap-12">
            <aside className="min-w-0 lg:sticky lg:top-28">
              <motion.nav
                {...rise(0.05)}
                aria-label="On this page"
                className="kit-card p-5"
              >
                <p className="text-[length:var(--text-label)] uppercase tracking-[0.06em] text-muted-foreground">
                  On this page
                </p>
                <ol className="mt-4 flex flex-col gap-1">
                  {sections.map((section, index) => {
                    const isActive = activeId === section.id;
                    return (
                      <li key={section.id}>
                        <button
                          type="button"
                          onClick={() => scrollToSection(section.id)}
                          className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left text-[length:var(--text-small)] transition-colors duration-200 ${
                            isActive
                              ? "bg-secondary text-foreground"
                              : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                          }`}
                        >
                          <span className="w-5 shrink-0 tabular-nums text-[length:var(--text-label)] text-muted-foreground">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="min-w-0 flex-1 leading-[1.35] [overflow-wrap:anywhere]">
                            {section.title}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`size-1.5 shrink-0 rounded-full transition-colors duration-200 ${
                              isActive ? "bg-foreground" : "bg-transparent"
                            }`}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </motion.nav>

              {renderContactCard("mt-6 hidden lg:block")}
            </aside>

            <div className="min-w-0">
              <motion.div
                {...rise(0.1)}
                className="kit-card px-[clamp(1.25rem,3vw,2.5rem)] py-2"
              >
                {sections.map((section, index) => (
                  <article
                    key={section.id}
                    id={section.id}
                    className={`scroll-mt-28 py-[clamp(1.75rem,3vw,2.5rem)] ${
                      index > 0 ? "border-t border-border" : ""
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="shrink-0 tabular-nums text-[length:var(--text-small)] text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h2 className="min-w-0 text-balance text-[length:var(--text-h2)] font-medium leading-[1.2] tracking-[-0.03em] text-foreground [overflow-wrap:anywhere]">
                        {section.title}
                      </h2>
                    </div>

                    <div className="mt-4 space-y-4 pl-0 sm:pl-8">
                      {section.paragraphs.map((paragraph, pIndex) => (
                        <p
                          key={`${section.id}-p-${pIndex}`}
                          className="text-[length:var(--text-body)] leading-[1.68] text-muted-foreground"
                        >
                          {paragraph}
                        </p>
                      ))}

                      {section.points && section.points.length > 0 && (
                        <ul className="mt-4 flex flex-col gap-3">
                          {section.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-3"
                            >
                              <div
                                aria-hidden="true"
                                className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-foreground/[0.08] text-foreground"
                              >
                                <Check size={12} />
                              </div>
                              <p className="min-w-0 text-[length:var(--text-small)] leading-[1.55] text-foreground/85">
                                {point}
                              </p>
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.note && (
                        <div className="mt-5 rounded-[var(--radius)] border border-border bg-background px-4 py-3.5">
                          <p className="text-[length:var(--text-small)] leading-[1.55] text-foreground/85">
                            {section.note}
                          </p>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </motion.div>

              {renderContactCard("mt-6 lg:hidden")}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
