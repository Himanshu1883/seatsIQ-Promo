"use client";
import { useCurrency } from "@/components/layout/Currency";

import { MatchBadges } from "./MatchBadges";
import { photo } from "@/content/photo";
import { useState, useEffect, useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/content/catalog";
import { areas, multipliers } from "@/content/profiles";
import { type Show } from "@/content/discovery";
export function Rail({
  title,
  href,
  children,
  style = "",
}: {
  title: string;
  href?: string;
  children: ReactNode;
  style?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [ends, set] = useState([true, true]);
  useEffect(() => {
    const el = ref.current!;
    function check() {
      const next = [
        el.scrollLeft < 2,
        el.scrollWidth - el.clientWidth - el.scrollLeft < 2,
      ];
      set((prev) => (prev[0] === next[0] && prev[1] === next[1] ? prev : next));
    }
    const ro = new ResizeObserver(check);
    ro.observe(el);
    el.addEventListener("scroll", check, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", check);
    };
  }, []);
  return (
    <section className="blockspace">
      <div className="heading">
        <h2>{title}</h2>
        {href && <Link href={href}>See all</Link>}
        {!ends.every(Boolean) &&
          [-1, 1].map((d, i) => (
            <button
              key={d}
              disabled={ends[i]}
              aria-label={(i ? "Next " : "Previous ") + title}
              onClick={() =>
                ref.current?.scrollBy({
                  left: d * ref.current.clientWidth * 0.85,
                  behavior: "smooth",
                })
              }
            >
              {i ? <ChevronRight /> : <ChevronLeft />}
            </button>
          ))}
      </div>
      <div className={"rail " + style} ref={ref}>
        {children}
      </div>
    </section>
  );
}
export function Card({ e }: { e: Show }) {
  const { formatMoney } = useCurrency();
  return (
    <Link prefetch={false} className="poster" href={"/event/" + e.slug}>
      <img decoding="async" src={photo(e.image)} alt="" />
      <span>{e.city}</span>
      <MatchBadges event={e} />
      <div>
        <small>{formatDate(e.date)}</small>
        <strong>{e.title}</strong>
        <p>{e.price ? "From " + formatMoney(e.price, e.currency) : e.venue}</p>
      </div>
    </Link>
  );
}
const storage = "iq-recent-events";
function historyIds(): string[] {
  try {
    const ids = JSON.parse(localStorage.getItem(storage) || "[]");
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}
export function Remember({ slug }: { slug: string }) {
  useEffect(() => {
    try {
      localStorage.setItem(
        storage,
        JSON.stringify(
          [slug, ...historyIds().filter((x) => x !== slug)].slice(0, 10),
        ),
      );
    } catch {}
  }, [slug]);
  return null;
}
export function Recent({
  shows,
  full = false,
}: {
  shows: Show[];
  full?: boolean;
}) {
  const [ids, set] = useState<string[]>([]);
  useEffect(() => {
    set(historyIds());
  }, []);
  const items = ids.flatMap((id) => shows.filter((e) => e.slug === id));
  if (!items.length)
    return full ? (
      <p className="notice">
        Open an event to see it here.{" "}
        <Link href="/explore">Browse events →</Link>
      </p>
    ) : null;
  return (
    <>
      <Rail
        title={full ? "Your history" : "Recently viewed"}
        href={full ? undefined : "/recent"}
      >
        {items.map((e) => (
          <Card key={e.slug} e={e} />
        ))}
      </Rail>
      {full && (
        <button
          onClick={() => {
            set([]);
            try {
              localStorage.removeItem(storage);
            } catch {}
          }}
        >
          Clear history
        </button>
      )}
    </>
  );
}
export { Listing } from "./Schedule";
export function Compare({ show }: { show: Show }) {
  const { formatMoney } = useCurrency();
  const [qty, Q] = useState(2),
    [section, S] = useState(""),
    [chosen, P] = useState("");
  const names = areas(show.competition, show.artist);
  const offers = names
    .map((name, i) => ({ name, factor: multipliers[i] }))
    .filter((x) => !section || x.name === section);
  return (
    <div>
      <h2>Compare tickets</h2>
      <p className="mt-3 text-muted">
        {show.available} sample tickets · Illustrative prices
      </p>
      <div className="controls">
        <select
          aria-label="Tickets"
          value={qty}
          onChange={(e) => Q(+e.target.value)}
        >
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option value={n} key={n}>
              {n} ticket{n > 1 ? "s" : ""}
            </option>
          ))}
        </select>
        <select
          aria-label="Section"
          value={section}
          onChange={(e) => {
            S(e.target.value);
            P("");
          }}
        >
          <option value="">All sections</option>
          {names.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </div>
      {offers.map((x) => {
        const unit = Math.round((show.price ?? 0) * x.factor);
        return (
          <button
            key={x.name}
            aria-pressed={chosen === x.name}
            className="offer"
            onClick={() => P(chosen === x.name ? "" : x.name)}
          >
            <span>
              {x.name}
              <small>{formatMoney(unit, show.currency)} each</small>
            </span>
            <b>{formatMoney(unit, show.currency, qty)} total</b>
            {chosen === x.name ? <Check /> : <ChevronRight />}
          </button>
        );
      })}
      {chosen && (
        <p className="notice">
          {qty} × {chosen} selected. This is a sample estimate. No tickets are
          reserved.
        </p>
      )}
    </div>
  );
}
