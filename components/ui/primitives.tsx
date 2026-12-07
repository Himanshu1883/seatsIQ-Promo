import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export function cn(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1400px] px-6 lg:px-12", className)}>{children}</div>;
}

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em]",
        tone === "dark" ? "text-white/70" : "text-ink/60",
      )}
    >
      <span aria-hidden className="size-2 rounded-[2px] bg-iq" />
      {children}
    </p>
  );
}

type HeadingProps = {
  lead: string;
  accent?: string;
  as?: "h1" | "h2";
  tone?: "light" | "dark";
  className?: string;
};

/** Two-tone headline: lead line at full contrast, accent line receding. */
export function TwoToneHeading({ lead, accent, as = "h2", tone = "light", className }: HeadingProps) {
  const Tag = as;
  return (
    <Tag
      className={cn(
        as === "h1" ? "h-display" : "h-section",
        tone === "dark" ? "text-white" : "text-ink",
        className,
      )}
    >
      <span className="block">{lead}</span>
      {accent ? (
        <span className={cn("block", tone === "dark" ? "text-white/45" : "text-ink/35")}>{accent}</span>
      ) : null}
    </Tag>
  );
}

type ButtonVariant = "primary" | "teal" | "outline" | "outline-dark" | "ghost-dark";

const buttonStyles: Record<ButtonVariant, string> = {
  primary: "bg-iq text-ink hover:bg-[#ffc81f] shadow-[0_10px_30px_-12px_rgba(245,183,0,0.8)]",
  teal: "bg-ink text-white hover:bg-ink-3",
  outline: "border border-ink/15 bg-white text-ink hover:border-ink/40",
  "outline-dark": "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
  "ghost-dark": "bg-white text-ink hover:bg-cream",
};

type ButtonProps = {
  href: string;
  variant?: ButtonVariant;
  arrow?: boolean;
  size?: "md" | "lg";
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

export function ButtonLink({
  href,
  variant = "primary",
  arrow = false,
  size = "lg",
  className,
  children,
  ...rest
}: ButtonProps) {
  const external = /^https?:|^mailto:/.test(href);
  const classes = cn(
    "group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold transition-colors duration-200",
    size === "lg" ? "h-[52px] px-7 text-[15px]" : "h-11 px-5 text-[14px]",
    buttonStyles[variant],
    className,
  );
  const inner = (
    <>
      {children}
      {arrow ? (
        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
      ) : null}
    </>
  );
  if (external) {
    return (
      <a href={href} className={classes} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {inner}
    </Link>
  );
}

export function NumberLabel({ n, label, tone = "light" }: { n: number | string; label?: string; tone?: "light" | "dark" }) {
  const num = typeof n === "number" ? String(n).padStart(2, "0") : n;
  return (
    <p className={cn("text-[13px] font-bold tabular", tone === "dark" ? "text-iq" : "text-iq-deep")}>
      {num}
      {label ? <span className={cn("font-semibold", tone === "dark" ? "text-white/60" : "text-muted")}> / {label}</span> : null}
    </p>
  );
}

export function IllustrativeTag({ tone = "dark" }: { tone?: "light" | "dark" }) {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]",
        tone === "dark" ? "bg-white/10 text-white/70" : "bg-ink/5 text-muted",
      )}
    >
      Illustrative
    </span>
  );
}
