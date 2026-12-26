import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Building2,
  Calendar,
  FileText,
  Folder,
  LayoutGrid,
  ListChecks,
  MessageSquare,
  Rocket,
  ShoppingBag,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

type Tone = "done" | "pending" | "alert";

type PanelVariant = "status" | "metrics" | "timeline";

type PanelRow = { name: string; status: string; tone?: Tone };

type PanelStat = { label: string; value: string; delta?: string };

type PanelStep = { name: string; time?: string; done?: boolean };

type Panel = {
  variant?: PanelVariant;
  icon?: string;
  title: string;
  meta?: string;
  rows?: PanelRow[];
  stats?: PanelStat[];
  chart?: number[];
  chartType?: "bars" | "line";
  steps?: PanelStep[];
  note?: string;
  action?: string;
};

type UseCase = {
  title: string;
  heading?: string;
  description?: string;
  points?: string[];
  tags?: string[];
  href?: string;
  panel?: Panel;
  imageSrc?: string;
  imageAlt?: string;
};

type FeaturesFluidUseCasesProps = {
  label?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  button?: { text: string; href: string };
  items?: UseCase[];
  variant?: PanelVariant;
  interval?: number;
  className?: string;
};

const ICONS: Record<string, LucideIcon> = {
  invoice: FileText,
  file: FileText,
  wallet: Wallet,
  shop: ShoppingBag,
  team: Users,
  chart: BarChart3,
  building: Building2,
  briefcase: Briefcase,
  rocket: Rocket,
  grid: LayoutGrid,
  calendar: Calendar,
  chat: MessageSquare,
  folder: Folder,
  tasks: ListChecks,
};

const DEFAULT_ITEMS: UseCase[] = [
  {
    title: "Small teams",
    heading: "Keep every project on track.",
    description: "See what is due, who owns it, and what needs attention in one calm workspace.",
    points: ["Tasks tracked from start to done", "Reminders before every deadline", "Weekly summary digest"],
    tags: ["Tracking", "Reminders", "Digest"],
  },
];

const statusToneClass = (tone: Tone = "pending") => {
  if (tone === "done") return "border-emerald-500/30 bg-emerald-500/10 text-emerald-300";
  if (tone === "alert") return "border-rose-400/30 bg-rose-400/10 text-rose-200";
  return "border-border bg-background/80 text-muted-foreground";
};

function ServiceSpec({ panel }: { panel: Panel }) {
  return (
    <div className="relative flex h-full flex-col justify-between rounded-xl border border-border bg-background/70 p-4 sm:p-5">
      <div>
        <div className="flex items-center justify-between gap-3 border-b border-border/80 pb-3">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-foreground/90">{panel.title}</p>
          {panel.meta && (
            <span className="shrink-0 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted-foreground">
              {panel.meta}
            </span>
          )}
        </div>

        {panel.rows && panel.rows.length > 0 && (
          <ul className="mt-3 flex flex-col divide-y divide-border/60">
            {panel.rows.map((row, idx) => (
              <li key={`${row.name}-${idx}`} className="flex items-center justify-between gap-3 py-2.5">
                <span className="truncate text-[length:var(--text-small)] text-foreground/85">{row.name}</span>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[0.68rem] tracking-[0.04em] whitespace-nowrap ${statusToneClass(row.tone)}`}
                >
                  {row.status}
                </span>
              </li>
            ))}
          </ul>
        )}

        {panel.stats && panel.stats.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-3">
            {panel.stats.map((stat, idx) => (
              <div key={`${stat.label}-${idx}`} className="rounded-lg border border-border/80 bg-card/60 p-3">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">{stat.label}</p>
                <p className="mt-1.5 font-serif text-[clamp(1.4rem,1.2rem+0.6vw,1.85rem)] leading-none text-foreground tabular-nums">
                  {stat.value}
                </p>
                {stat.delta && (
                  <p className="mt-1 font-mono text-[0.65rem] text-emerald-400/90">{stat.delta}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {panel.steps && panel.steps.length > 0 && (
          <ol className="mt-3 flex flex-col gap-2.5">
            {panel.steps.map((step, idx) => (
              <li key={`${step.name}-${idx}`} className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`size-2 shrink-0 rounded-full border ${
                      step.done
                        ? "border-emerald-400 bg-emerald-400"
                        : "border-muted-foreground/60 bg-transparent"
                    }`}
                  />
                  <span className="truncate text-[length:var(--text-small)] text-foreground/85">{step.name}</span>
                </div>
                {step.time && (
                  <span className="shrink-0 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted-foreground tabular-nums">
                    {step.time}
                  </span>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>

      {panel.note && (
        <p className="mt-4 border-t border-border/70 pt-3 text-[0.8rem] leading-[1.45] text-muted-foreground">
          {panel.note}
        </p>
      )}
    </div>
  );
}

export default function FeaturesFluidUseCases({
  label = "Services",
  title = "Where Tech Meets Networking",
  mutedTitle = "Networking",
  description = "Smart NFC cards and fast, editable web builds crafted for instant connection.",
  button,
  items = DEFAULT_ITEMS,
  className = "",
}: FeaturesFluidUseCasesProps) {
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  return (
    <section aria-label={label || title} className={`relative py-[var(--section-space)] text-foreground ${className}`}>
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-border pb-8 lg:flex-row lg:items-end lg:pb-10">
          <div className="min-w-0 max-w-[44rem]">
            {label && (
              <motion.p
                {...rise(0)}
                className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-muted-foreground"
              >
                {label}
              </motion.p>
            )}
            <MutedAccentTitle
              text={title}
              muted={mutedTitle}
              as="h2"
              className="mt-4 text-[length:var(--text-h1)] font-normal leading-[1.03] tracking-[-0.02em]"
            />
            {description && (
              <motion.p
                {...rise(0.1)}
                className="mt-4 max-w-[42rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground"
              >
                {description}
              </motion.p>
            )}
          </div>

          <motion.div {...rise(0.14)} className="flex shrink-0 items-center gap-4">
            <span className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-muted-foreground tabular-nums">
              {String(items.length).padStart(2, "0")} Disciplines
            </span>
            {button && (
              <a href={button.href} className="btn-primary">
                {button.text}
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            )}
          </motion.div>
        </div>

        <ol className="mt-8 flex flex-col gap-5 sm:mt-10 sm:gap-6">
          {items.map((item, index) => {
            const Icon = ICONS[item.panel?.icon ?? ""] ?? LayoutGrid;
            const num = String(index + 1).padStart(2, "0");
            const tags = item.tags && item.tags.length > 0 ? item.tags : item.points ?? [];
            const ctaHref = item.href ?? "#contact";

            return (
              <motion.li
                key={`${item.title}-${index}`}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: base, ease, delay: Math.min(index, 3) * 0.06 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-foreground/25"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_14%,transparent)_0%,transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:radial-gradient(rgba(244,244,245,0.22)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_85%_20%,#000_0%,transparent_60%)]"
                />

                <div className="relative grid gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-stretch lg:gap-10 lg:p-9">
                  <div className="flex min-w-0 flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-[0.78rem] font-medium tracking-[0.16em] text-muted-foreground tabular-nums">
                            {num}
                          </span>
                          <span aria-hidden="true" className="h-px w-6 bg-border transition-colors duration-300 group-hover:bg-foreground/40" />
                          <span className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-foreground/85">
                            {item.title}
                          </span>
                        </div>
                        <div
                          aria-hidden="true"
                          className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-background/80 text-foreground/80 transition-colors duration-300 group-hover:border-foreground/25 group-hover:text-foreground"
                        >
                          <Icon size={16} strokeWidth={1.6} />
                        </div>
                      </div>

                      {item.heading && (
                        <h3 className="mt-6 max-w-[26ch] text-balance font-serif text-[clamp(1.75rem,1.4rem+1.4vw,2.65rem)] font-normal leading-[1.08] tracking-[-0.02em] text-foreground">
                          {item.heading}
                        </h3>
                      )}

                      {item.description && (
                        <p className="mt-3.5 max-w-[54ch] text-pretty text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
                          {item.description}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      {tags.length > 0 && (
                        <ul className="flex flex-wrap gap-2">
                          {tags.map((tag, tagIdx) => (
                            <li
                              key={`${tag}-${tagIdx}`}
                              className="rounded-full border border-border bg-background/80 px-3 py-1 font-mono text-[0.7rem] tracking-[0.04em] text-foreground/80 transition-colors duration-300 group-hover:border-foreground/20"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      )}

                      <a
                        href={ctaHref}
                        className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-foreground/85 transition-colors hover:text-foreground"
                      >
                        {item.panel?.action ?? "Learn more"}
                        <ArrowUpRight size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </div>
                  </div>

                  {item.panel && (
                    <div className="min-w-0">
                      <ServiceSpec panel={item.panel} />
                    </div>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
