"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";
import {
  coverage,
  coverageCategoryLabel,
  coverageFilters,
  type CoverageCategory,
} from "@/content/landing";
import { Container, Eyebrow, TwoToneHeading, cn } from "@/components/ui/primitives";
type Filter = "all" | CoverageCategory;

const INITIAL = 8;

export function Coverage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState(false);

  const matching = useMemo(
    () => coverage.items.filter((c) => filter === "all" || c.category === filter),
    [filter],
  );
  const items = expanded ? matching : matching.slice(0, INITIAL);
  const hidden = matching.length - items.length;

  return (
    <section id="coverage" aria-label="Coverage" className="bg-cream py-24 lg:py-32">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow>{coverage.eyebrow}</Eyebrow>
            <TwoToneHeading lead={coverage.lead} accent={coverage.accent} className="mt-4" />
          </div>
          <p className="max-w-md text-[16px] leading-relaxed text-muted">{coverage.intro}</p>
        </div>

        <div className="mt-12 border-b border-line">
          <div role="tablist" aria-label="Filter coverage" className="-mb-px flex flex-wrap gap-x-7">
            {coverageFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => {
                  setFilter(f.id);
                  setExpanded(false);
                }}
                className={cn(
                  "h-12 shrink-0 border-b-2 text-[15px] font-semibold transition-colors",
                  filter === f.id
                    ? "border-iq text-ink"
                    : "border-transparent text-muted hover:text-ink",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {items.map((item) => (
          <article
            key={item.name}
            className={cn(
              "group relative h-[240px] min-w-0 overflow-hidden rounded-[var(--radius-card)] border border-line bg-ink sm:h-[340px]",
              item.soon && "opacity-70",
            )}
          >
            {item.image ? (
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 340px, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <div className={cn("absolute inset-0 bg-gradient-to-br", item.tone ?? "from-ink-2 to-ink-3")}>
                <span className="absolute -bottom-6 -right-2 select-none text-[120px] font-bold leading-none tracking-tighter text-white/10">
                  {item.name.split(" ").map((w) => w[0]).join("").slice(0, 3)}
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
            <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-black/30 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
              {coverageCategoryLabel[item.category]}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold",
                  item.soon ? "bg-white/15 text-white/80" : "bg-down/20 text-down",
                )}
              >
                {!item.soon ? <span className="size-1.5 rounded-full bg-down" /> : null}
                {item.soon ? "Coming soon" : "Live"}
              </span>
              <h3 className="mt-3 text-[17px] font-bold leading-tight tracking-[-0.02em] sm:text-[21px]">{item.name}</h3>
              <p className="mt-1 line-clamp-1 text-[13px] text-white/70 sm:text-[14px]">{item.line}</p>
            </div>
          </article>
        ))}
      </div>

        {hidden > 0 || expanded ? (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              aria-expanded={expanded}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/15 px-6 text-[14px] font-bold text-ink transition-colors hover:border-ink/40"
            >
              {expanded ? "Show fewer" : `Show all ${matching.length}`}
              <ChevronDown className={cn("size-4 transition-transform", expanded && "rotate-180")} aria-hidden />
            </button>
          </div>
        ) : null}

        <p className="mt-8 text-[14px] text-muted">
          <span className="font-semibold text-ink">Coming soon:</span> {coverage.comingSoon.join(" · ")}
        </p>

        <div className="mt-20 flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
          <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-ink">
            {coverage.marketplacesTitle} <span className="text-muted">· {coverage.marketplaces.length}</span>
          </h3>
          <p className="text-[13px] text-muted">{coverage.marketplacesNote}</p>
        </div>
      </Container>

      <div className="group relative mt-6 overflow-hidden border-y border-line py-7 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="sr-only">
          {coverage.marketplaces.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <div aria-hidden className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {coverage.marketplaces.map((m) => (
                <span
                  key={m}
                  className="flex items-center gap-10 whitespace-nowrap pl-10 text-[30px] font-bold tracking-[-0.035em] text-ink/80 [font-stretch:112%] lg:text-[40px]"
                >
                  {m}
                  <span className="size-2 rounded-full bg-iq" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
