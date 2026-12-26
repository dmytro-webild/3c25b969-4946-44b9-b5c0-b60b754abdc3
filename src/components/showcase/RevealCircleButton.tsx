"use client";

import type { AriaAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ButtonVariant = "primary" | "secondary" | "glass" | "light";
type ButtonSize = "sm" | "md";

interface RevealCircleButtonProps {
  text?: string;
  children?: ReactNode;
  href?: string;
  to?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  ariaLive?: AriaAttributes["aria-live"];
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const isInternalRoute = (value?: string) =>
  Boolean(value && value.startsWith("/") && !value.startsWith("//"));

const VARIANT_CLASSES: Record<ButtonVariant, { pill: string; circle: string; ring: string }> = {
  primary: {
    pill: "bg-primary text-primary-foreground",
    circle: "bg-primary text-primary-foreground",
    ring: "focus-visible:[&>.inner]:ring-ring focus-visible:[&>.inner]:ring-offset-background",
  },
  secondary: {
    pill: "bg-secondary text-secondary-foreground border border-foreground/15",
    circle: "bg-secondary text-secondary-foreground border border-foreground/15",
    ring: "focus-visible:[&>.inner]:ring-ring focus-visible:[&>.inner]:ring-offset-background",
  },
  glass: {
    pill: "border border-white/25 bg-white/10 text-white backdrop-blur-md",
    circle: "border border-white/25 bg-white/10 text-white backdrop-blur-md",
    ring: "focus-visible:[&>.inner]:ring-white focus-visible:[&>.inner]:ring-offset-transparent",
  },
  light: {
    pill: "bg-white text-black",
    circle: "bg-white text-black",
    ring: "focus-visible:[&>.inner]:ring-white focus-visible:[&>.inner]:ring-offset-transparent",
  },
};

const SIZE_CLASSES: Record<
  ButtonSize,
  {
    outer: string;
    inner: string;
    innerHover: string;
    circleSlotHover: string;
    circle: string;
    icon: string;
  }
> = {
  sm: {
    outer: "h-[2.75rem]",
    inner: "h-[2.75rem] px-5",
    innerHover: "[@media(hover:hover)]:group-hover:px-4 group-focus-visible:px-4",
    circleSlotHover:
      "[@media(hover:hover)]:group-hover:w-[3rem] [@media(hover:hover)]:group-hover:pl-1 group-focus-visible:w-[3rem] group-focus-visible:pl-1",
    circle: "h-[2.75rem] w-[2.75rem]",
    icon: "size-[1rem]",
  },
  md: {
    outer: "h-[3rem]",
    inner: "h-[3rem] px-6",
    innerHover: "[@media(hover:hover)]:group-hover:px-5 group-focus-visible:px-5",
    circleSlotHover:
      "[@media(hover:hover)]:group-hover:w-[3.25rem] [@media(hover:hover)]:group-hover:pl-1 group-focus-visible:w-[3.25rem] group-focus-visible:pl-1",
    circle: "h-[3rem] w-[3rem]",
    icon: "size-[1.1rem]",
  },
};

const RevealCircleButton = ({
  text,
  children,
  href,
  to,
  type = "button",
  disabled = false,
  onClick,
  className,
  ariaLabel,
  ariaLive,
  variant = "primary",
  size = "md",
}: RevealCircleButtonProps) => {
  const styles = VARIANT_CLASSES[variant];
  const sizing = SIZE_CLASSES[size];
  const content = children ?? text ?? "Discover now";
  const computedLabel = ariaLabel ?? (typeof text === "string" ? text : undefined);

  const rootClassName = cn(
    "group relative inline-flex cursor-pointer items-center border-0 bg-transparent p-0 font-[family-name:var(--font-body)] text-[length:var(--text-small)] font-medium leading-none no-underline outline-none focus-visible:[&>.inner]:ring-2 focus-visible:[&>.inner]:ring-offset-2",
    sizing.outer,
    styles.ring,
    disabled && "cursor-not-allowed opacity-80",
    className,
  );

  const innerContent = (
    <>
      <div
        className={cn(
          "inner relative z-[1] flex min-w-0 flex-1 items-center justify-center overflow-hidden whitespace-nowrap rounded-full transition-[padding,background-color,color,border-color] duration-500 ease-[cubic-bezier(0.165,0.84,0.44,1)] motion-reduce:transition-none",
          sizing.inner,
          styles.pill,
          !disabled && sizing.innerHover,
        )}
      >
        <span
          className={cn(
            "m-0 inline-block leading-none transition-transform duration-500 ease-[cubic-bezier(0.165,0.84,0.44,1)] motion-reduce:transition-none",
            !disabled &&
              "[@media(hover:hover)]:group-hover:scale-[0.94] group-focus-visible:scale-[0.94]",
          )}
        >
          {content}
        </span>
      </div>
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none flex w-0 shrink-0 items-center justify-start overflow-hidden pl-0 transition-[width,padding] duration-500 ease-[cubic-bezier(0.165,0.84,0.44,1)] motion-reduce:transition-none",
          !disabled && sizing.circleSlotHover,
        )}
      >
        <div
          className={cn(
            "flex shrink-0 origin-left scale-0 items-center justify-center overflow-hidden whitespace-nowrap rounded-full transition-transform duration-500 ease-[cubic-bezier(0.165,0.84,0.44,1)] motion-reduce:transition-none [&>div]:-translate-x-full [&>div]:transition-transform [&>div]:duration-300 [&>div]:delay-100 [&>div]:ease-[cubic-bezier(0.165,0.84,0.44,1)]",
            sizing.circle,
            styles.circle,
            !disabled &&
              "[@media(hover:hover)]:group-hover:scale-100 group-focus-visible:scale-100 [@media(hover:hover)]:group-hover:[&>div]:translate-x-0 group-focus-visible:[&>div]:translate-x-0",
          )}
        >
          <div className="grid h-full w-full place-items-center">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={cn("block", sizing.icon)}
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </div>
        </div>
      </div>
    </>
  );

  const routeTarget = to ?? (isInternalRoute(href) ? href : undefined);

  if (routeTarget) {
    return (
      <Link
        to={routeTarget}
        onClick={onClick}
        aria-label={computedLabel}
        aria-live={ariaLive}
        className={rootClassName}
      >
        {innerContent}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={computedLabel}
        aria-live={ariaLive}
        className={rootClassName}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={computedLabel}
      aria-live={ariaLive}
      className={rootClassName}
    >
      {innerContent}
    </button>
  );
};

export default RevealCircleButton;
