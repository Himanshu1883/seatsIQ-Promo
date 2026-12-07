import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { Container, cn } from "@/components/ui/primitives";

export function ExploreShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="min-h-svh bg-cream pt-[72px]">
        {children}
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-muted">
        {items.map((item, i) => (
          <li key={item.label} className="inline-flex items-center gap-2">
            {i > 0 ? <span aria-hidden>/</span> : null}
            {item.href ? (
              <Link href={item.href} className="hover:text-ink">
                {item.label}
              </Link>
            ) : (
              <span className="text-ink">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  meta,
  actions,
  image,
}: {
  eyebrow?: string;
  title: string;
  meta?: ReactNode;
  actions?: ReactNode;
  image?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden border-b border-line", image ? "bg-ink text-white" : "bg-paper")}>
      {image ? (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/30" />
        </>
      ) : null}
      <Container className="relative py-12 lg:py-16">
        {eyebrow ? (
          <p className={cn("text-[12px] font-bold uppercase tracking-[0.16em]", image ? "text-iq" : "text-ink/50")}>
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 max-w-[18ch] text-[clamp(2.2rem,1.2rem+3vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.04em] [font-stretch:112%]">
          {title}
        </h1>
        {meta ? <div className={cn("mt-4 text-[15px]", image ? "text-white/75" : "text-muted")}>{meta}</div> : null}
        {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
      </Container>
    </div>
  );
}

