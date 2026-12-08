"use client";
import { useCurrency } from "@/components/layout/Currency";

import { MatchBadges } from "./MatchBadges";
import { photo } from "@/content/photo";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  Shield,
  Landmark,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ArrowUpDown,
  Check,
  Search,
  X,
  Clock3,
} from "lucide-react";
import {
  teams,
  formatShortDate,
  competitionBySlug,
  artistBySlug,
} from "@/content/catalog";
import type { Show } from "@/content/discovery";
const club = (slug?: string) => teams.find((t) => t.slug === slug);
const fields = [
  { name: "City", icon: MapPin, values: (e: Show) => [e.city] },
  {
    name: "Team",
    icon: Shield,
    values: (e: Show) => [e.home, e.away].flatMap((x) => club(x)?.name || []),
  },
  { name: "Venue", icon: Landmark, values: (e: Show) => [e.venue] },
  {
    name: "Competition",
    icon: Shield,
    values: (e: Show) => [
      competitionBySlug(e.competition)?.name ??
        artistBySlug(e.artist ?? "")?.name ??
        "Other events",
    ],
  },
];
const iso = (d: Date) => d.toISOString().slice(0, 10);
const display = (s: string) =>
  new Date(s + "T12:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
function Calendar({
  shows,
  from,
  to,
  change,
}: {
  shows: Show[];
  from: string;
  to: string;
  change: (a: string, b: string) => void;
}) {
  const [month, setMonth] = useState((from || shows[0].date).slice(0, 7));
  const [start, pick] = useState("");
  const [year, m] = month.split("-").map(Number);
  const day = (n: number) => new Date(Date.UTC(year, m - 1, n));
  const offset = (day(1).getUTCDay() + 6) % 7;
  const dates = new Set(shows.map((e) => e.date));
  return (
    <div className="dategrid">
      <div className="monthbar">
        <button
          aria-label="Previous month"
          disabled={month <= shows[0].date.slice(0, 7)}
          onClick={() => setMonth(iso(day(0)).slice(0, 7))}
        >
          <ChevronLeft />
        </button>
        <strong>
          {day(1).toLocaleDateString("en-GB", {
            month: "long",
            year: "numeric",
            timeZone: "UTC",
          })}
        </strong>
        <button
          aria-label="Next month"
          disabled={month >= shows[shows.length - 1].date.slice(0, 7)}
          onClick={() =>
            setMonth(iso(new Date(Date.UTC(year, m, 1))).slice(0, 7))
          }
        >
          <ChevronRight />
        </button>
      </div>
      <div className="dates">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
          <small key={d}>{d}</small>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <span key={i} />
        ))}
        {Array.from(
          { length: new Date(Date.UTC(year, m, 0)).getUTCDate() },
          (_, i) => {
            const d = iso(day(i + 1));
            return (
              <button
                key={d}
                aria-label={d}
                aria-pressed={start ? start === d : from === d || to === d}
                className={
                  (dates.has(d) ? "has-date " : "") +
                  (!start && d > from && d < to ? "between" : "")
                }
                onClick={() =>
                  start
                    ? change(...([start, d].sort() as [string, string]))
                    : pick(d)
                }
              >
                {i + 1}
              </button>
            );
          },
        )}
      </div>
      <p>
        {start
          ? "Choose an end date or the same day again."
          : "Dots mark event dates. Choose a start date."}
      </p>
      <div className="monthbar">
        <button onClick={() => change("", "")}>Clear</button>
        <button
          className="gold"
          onClick={() =>
            start
              ? change(start, start)
              : change(iso(day(1)), iso(new Date(Date.UTC(year, m, 0))))
          }
        >
          {start ? "Only " + display(start) : "Full month"}
        </button>
      </div>
    </div>
  );
}
export function Listing({
  shows,
  title = "Upcoming events",
}: {
  shows: Show[];
  title?: string;
}) {
  const { formatMoney, convert } = useCurrency();
  const [open, setOpen] = useState(""),
    [term, search] = useState(""),
    [filters, setFilters] = useState<Record<string, string[]>>({}),
    [range, setRange] = useState(["", ""]),
    [sort, order] = useState("Soonest first"),
    [limit, more] = useState(10);
  const [from, to] = range;
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function close(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) setOpen("");
    }
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  const toggle = (name: string) => {
    setOpen(open === name ? "" : name);
    search("");
  };
  function select(name: string, v: string) {
    const a = filters[name] || [];
    setFilters({
      ...filters,
      [name]: a.includes(v) ? a.filter((x) => x !== v) : [...a, v],
    });
    more(10);
  }
  const active = Object.entries(filters).flatMap(([k, vs]) =>
    vs.map((v) => [k, v]),
  );
  const clear = () => {
    setFilters({});
    setRange(["", ""]);
    more(10);
    setOpen("");
  };
  const eligible = shows.filter((e) =>
    fields.every(
      (f) =>
        !filters[f.name]?.length ||
        f.values(e).some((v) => filters[f.name].includes(v)),
    ),
  );
  const rows = eligible.filter((e) => e.date >= from && (!to || e.date <= to));
  const options = [
    "Soonest first",
    "Latest first",
    ...(shows.some((e) => e.price) ? ["Lowest price"] : []),
    "A to Z",
  ];
  if (sort === "Latest first") rows.reverse();
  if (sort === "Lowest price")
    rows.sort(
      (a, b) =>
        convert(a.price ?? Infinity, a.currency) -
        convert(b.price ?? Infinity, b.currency),
    );
  if (sort === "A to Z") rows.sort((a, b) => a.title.localeCompare(b.title));
  const football = shows.length > 0 && shows.every((e) => e.home && e.away);
  return (
    <section className="blockspace schedule">
      <div className="scheduleTitle">
        <h2>{title}</h2>
        <span aria-live="polite">
          {rows.length}{" "}
          {football
            ? rows.length === 1
              ? "match"
              : "matches"
            : rows.length === 1
              ? "event"
              : "events"}
        </span>
      </div>
      {!!shows.length && (
        <div
          className="toolrow"
          ref={root}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen("");
          }}
        >
          {fields.map(({ name, icon: Icon, values }) => {
            const choices = [...new Set(shows.flatMap(values))].sort();
            if (choices.length < 2) return null;
            return (
              <div className="picker" key={name}>
                <button
                  aria-expanded={open === name}
                  className="trigger"
                  onClick={() => toggle(name)}
                >
                  <Icon />
                  {name}
                  {!!filters[name]?.length && <b>{filters[name].length}</b>}
                  <ChevronDown />
                </button>
                {open === name && (
                  <div className="popover">
                    <label>
                      <Search />
                      <input
                        autoFocus
                        placeholder={"Find " + name.toLowerCase()}
                        value={term}
                        onChange={(e) => search(e.target.value)}
                      />
                    </label>
                    <div className="choiceList">
                      {choices
                        .filter((v) =>
                          v.toLowerCase().includes(term.toLowerCase()),
                        )
                        .map((v) => (
                          <button
                            key={v}
                            aria-pressed={!!filters[name]?.includes(v)}
                            onClick={() => select(name, v)}
                          >
                            {name === "Team" && (
                              <img
                                alt=""
                                src={teams.find((t) => t.name === v)?.logo}
                              />
                            )}{" "}
                            {v}
                            <span>
                              {
                                shows.filter((e) => values(e).includes(v))
                                  .length
                              }
                            </span>
                            {filters[name]?.includes(v) && <Check />}
                          </button>
                        ))}
                    </div>
                    <button className="apply" onClick={() => setOpen("")}>
                      Show {rows.length} results
                    </button>
                  </div>
                )}
              </div>
            );
          })}
          <div className="picker">
            <button
              className="trigger"
              aria-expanded={open === "Date"}
              onClick={() => toggle("Date")}
            >
              <CalendarDays />
              {from
                ? display(from) + (from === to ? "" : " – " + display(to))
                : "Date"}
              <ChevronDown />
            </button>
            {open === "Date" && (
              <div className="popover calendar">
                <Calendar
                  shows={eligible.length ? eligible : shows}
                  from={from}
                  to={to}
                  change={(a, b) => {
                    setRange([a, b]);
                    setOpen("");
                    more(10);
                  }}
                />
              </div>
            )}
          </div>
          <div className="picker sorting">
            <button
              className="trigger"
              aria-expanded={open === "Sort"}
              onClick={() => toggle("Sort")}
            >
              <ArrowUpDown />
              {sort}
              <ChevronDown />
            </button>
            {open === "Sort" && (
              <div className="popover">
                {options.map((v) => (
                  <button
                    key={v}
                    aria-pressed={sort === v}
                    onClick={() => {
                      order(v);
                      setOpen("");
                    }}
                  >
                    {v}
                    {sort === v && <Check />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      {(active.length > 0 || from) && (
        <div className="tags">
          {active.map(([k, v]) => (
            <button key={k + v} onClick={() => select(k, v)}>
              {v}
              <X />
            </button>
          ))}
          <button onClick={clear}>Clear all</button>
        </div>
      )}
      {rows.slice(0, limit).map((e, i) => {
        const d = formatShortDate(e.date);
        return (
          <div key={e.slug}>
            {sort.includes("first") &&
              rows[i - 1]?.date.slice(0, 7) !== e.date.slice(0, 7) && (
                <h3>
                  {new Date(e.date + "T12:00Z").toLocaleDateString("en-GB", {
                    month: "long",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </h3>
              )}
            <Link
              prefetch={false}
              className="fixture"
              href={"/event/" + e.slug}
            >
              <time dateTime={e.date}>
                <span>{d.month}</span>
                {d.day}
              </time>
              <div className="when">
                <b>{d.weekday}</b>
                <span>{e.time || "TBC"}</span>
              </div>
              <div className="duo">
                {(e.home && e.away) || e.competition === "six-nations" ? (
                  <MatchBadges event={e} />
                ) : (
                  <img
                    className="single"
                    decoding="async"
                    src={photo(e.image)}
                    alt=""
                  />
                )}
              </div>
              <div className="fixtureInfo">
                <strong>{e.title}</strong>
                <div>
                  <span>
                    <Clock3 />
                    {d.weekday} · {e.time || "TBC"}
                  </span>
                  <MapPin />
                  {e.venue} · {e.city}
                </div>
              </div>
              {e.price && (
                <div className="price">
                  From <b>{formatMoney(e.price, e.currency)}</b>
                  <small>{e.available} tickets</small>
                </div>
              )}
              <span className="action">
                {e.price ? "Compare prices" : "View event"}
                <ChevronRight />
              </span>
            </Link>
          </div>
        );
      })}
      {!rows.length && (
        <div className="notice">
          {shows.length ? (
            <button onClick={clear}>
              No matching events. Clear all filters →
            </button>
          ) : (
            <Link href="/explore">
              No dates announced here. Browse other events →
            </Link>
          )}
        </div>
      )}
      {limit < rows.length && (
        <button className="load" onClick={() => more(limit + 10)}>
          Show {Math.min(10, rows.length - limit)} more{" "}
          {football ? "matches" : "events"} <ChevronDown />
        </button>
      )}
    </section>
  );
}
