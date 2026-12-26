import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";
import Media from "@/components/kit/Media";

type Link = { text: string; href: string };
type Column = { title: string; links: Link[] };

type FooterSubscribeWordmarkProps = {
  brand?: string;
  logoSrc?: string;
  eyebrow?: string;
  heading?: string;
  responseLine?: string;
  cta?: { text: string; href: string };
  email?: string;
  backdropSrc?: string;
  backdropAlt?: string;
  description?: string;
  subscribe?: { placeholder?: string; button?: string };
  successText?: string;
  sendingText?: string;
  errorText?: string;
  columns?: Column[];
  socials?: Link[];
  copyright?: string;
  className?: string;
};

const DEFAULT_COLUMNS: Column[] = [
  { title: "Product", links: [{ text: "Overview", href: "#hero" }, { text: "Showcase", href: "#showcase" }, { text: "Pricing", href: "#pricing" }] },
  { title: "Company", links: [{ text: "Services", href: "#services" }, { text: "FAQ", href: "#faq" }, { text: "Contact", href: "#contact" }] },
];

export default function FooterSubscribeWordmark({
  brand = "BST(BHORIA SMART TECH)",
  logoSrc,
  eyebrow = "Start a Project",
  heading = "Let’s build your next smart connection.",
  responseLine = "Typical response within one business day.",
  cta = { text: "Send Inquiry", href: "#contact" },
  email,
  backdropSrc = "photo://minimal dark matte black studio hardware desk moody lighting abstract",
  backdropAlt = "Dark minimalist studio backdrop",
  description = "Smart NFC cards and high-performance web development solutions.",
  subscribe = { placeholder: "Enter your email address", button: "Subscribe" },
  successText = "Subscribed",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  columns = DEFAULT_COLUMNS,
  socials = [
    { text: "LinkedIn", href: "#" },
    { text: "Instagram", href: "#" },
    { text: "X / Twitter", href: "#" },
  ],
  copyright = "© 2026 BST(BHORIA SMART TECH). All rights reserved.",
  className = "",
}: FooterSubscribeWordmarkProps) {
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();
  const form = useSiteForm();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement("textarea");
      input.value = email;
      input.setAttribute("readonly", "");
      input.style.position = "absolute";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const rise = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  return (
    <section
      aria-label="Contact and Footer"
      className={`relative overflow-hidden border-t border-border bg-background text-foreground ${className}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {backdropSrc && (
          <Media
            src={backdropSrc}
            alt={backdropAlt}
            loading="lazy"
            decoding="async"
            className="size-full object-cover opacity-20 saturate-[0.25]"
          />
        )}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,color-mix(in_srgb,var(--accent)_12%,transparent)_0%,transparent_55%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/85 to-background" />
      </div>

      <div className="relative mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center py-[clamp(4.5rem,7vw,7.5rem)] text-center">
          {eyebrow && (
            <motion.p
              {...rise(0)}
              className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-muted-foreground"
            >
              {eyebrow}
            </motion.p>
          )}

          <motion.h2
            {...rise(0.06)}
            className="mx-auto mt-5 max-w-[16ch] text-balance font-serif text-[clamp(2.5rem,1.7rem+3.4vw,5rem)] font-normal leading-[1.02] tracking-[-0.02em] text-foreground"
          >
            {heading}
          </motion.h2>

          {responseLine && (
            <motion.p
              {...rise(0.12)}
              className="mx-auto mt-5 max-w-[40ch] text-pretty text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground"
            >
              {responseLine}
            </motion.p>
          )}

          <motion.div
            {...rise(0.18)}
            className="mx-auto mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            {cta && (
              <a href={cta.href} className="btn-primary rounded-full px-6">
                {cta.text}
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            )}

            {email && (
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                aria-label={copied ? `Copied ${email}` : `Copy email address ${email}`}
                className="inline-flex min-h-[2.75rem] items-center gap-2.5 rounded-full border border-border bg-card/85 px-5 font-mono text-[0.78rem] tracking-[0.04em] text-foreground backdrop-blur-sm transition-colors duration-300 hover:border-foreground/35 hover:bg-secondary focus-visible:border-foreground/50 focus-visible:outline-none"
              >
                <span>{copied ? "Copied" : email}</span>
                {copied ? (
                  <Check size={14} aria-hidden="true" className="text-emerald-400" />
                ) : (
                  <Copy size={14} aria-hidden="true" className="text-muted-foreground" />
                )}
              </button>
            )}
          </motion.div>
        </div>

        <div className="border-t border-border/80 py-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
            <div className="max-w-[26rem]">
              <a href="#hero" aria-label={brand} className="inline-flex items-center gap-3 text-foreground">
                {logoSrc ? (
                  <img src={logoSrc} alt={brand} loading="lazy" decoding="async" className="h-[2rem] w-auto max-w-[12rem] object-contain" />
                ) : (
                  <p className="font-mono text-[0.82rem] uppercase tracking-[0.14em] text-foreground">{brand}</p>
                )}
              </a>
              {description && (
                <p className="mt-4 text-pretty text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                  {description}
                </p>
              )}
              <form onSubmit={form.onSubmit} className="mt-6 flex h-11 w-full max-w-[22rem] overflow-hidden rounded-full border border-border bg-card/90">
                {form.honeypot}
                <input
                  type="email"
                  name="email"
                  required
                  aria-label={subscribe.placeholder ?? "Email"}
                  placeholder={subscribe.placeholder}
                  className="min-w-0 flex-1 bg-transparent px-4 text-[length:var(--text-small)] text-foreground outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="submit"
                  disabled={form.sent || form.sending}
                  aria-live="polite"
                  className="shrink-0 whitespace-nowrap bg-primary px-4 text-[length:var(--text-small)] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  {form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : subscribe.button}
                </button>
              </form>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
              {columns.map((column, i) => (
                <div key={`${column.title}-${i}`}>
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted-foreground">
                    {column.title}
                  </p>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {column.links.map((link, j) => (
                      <li key={`${link.text}-${j}`}>
                        <a
                          href={link.href}
                          className="text-[length:var(--text-small)] text-foreground/85 transition-colors hover:text-foreground"
                        >
                          {link.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border/70 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.72rem] tracking-[0.04em] text-muted-foreground">{copyright}</p>
          {socials.length > 0 && (
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {socials.map((social, i) => (
                <li key={`${social.text}-${i}`}>
                  <a
                    href={social.href}
                    className="whitespace-nowrap font-mono text-[0.72rem] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {social.text}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
