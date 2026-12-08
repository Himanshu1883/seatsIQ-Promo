"use client";
import { useCurrency } from "@/components/layout/Currency";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { formatDate } from "@/content/catalog";
import { areas, multipliers } from "@/content/profiles";
import type { Show } from "@/content/discovery";

export function CompareExample({ events }: { events: Show[] }) {
  const [index, setIndex] = useState(0);
  const event = events[index] ?? events[0];
  if (!event) return null;

  return (
    <section className="compareDemo" id="compare-tickets">
      <div className="compareIntro">
        <p className="kicker">How SeatsIQ works</p>
        <h2>Same block. Lowest price first.</h2>
        <p>
          Marketplaces list the same section at different prices. Pick a
          section and ticket count to see who’s cheapest.
        </p>
        <Link href="/explore">
          Browse all events <ArrowRight size={14} />
        </Link>
      </div>

      <div className="demoBox">
        <div className="demoTabs" role="group" aria-label="Sample event">
          {events.map((e, i) => (
            <button
              key={e.slug}
              aria-pressed={e === event}
              onClick={() => setIndex(i)}
            >
              {e.artist
                ? "Concert"
                : e.competition === "formula-1"
                  ? "Formula 1"
                  : "Football"}
            </button>
          ))}
        </div>
        <div className="demoHead">
          <h3>{event.title}</h3>
          <small>
            {formatDate(event.date)} · {event.venue}
          </small>
        </div>
        <MarketComparison key={event.slug} event={event} />
        <div className="demoEnd">
          <small>Illustrative marketplaces</small>
          <Link href={"/event/" + event.slug}>
            View event <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function MarketComparison({ event }: { event: Show }) {
  const { convert, format: money } = useCurrency();
  const [qty, setQty] = useState(2);
  const [block, choose] = useState(0);
  const sections = areas(event.competition, event.artist);
  const base = Math.round((event.price ?? 0) * multipliers[block]);
  const offset =
    ([...event.slug].reduce((sum, c) => sum + c.charCodeAt(0), 0) + block) % 4;
  const offers = ["A", "B", "C", "D"]
    .map((id, i) => {
      const factor = [1, 1.14, 1.06, 1.21][(i + offset) % 4];
      return {
        name: "Marketplace " + id,
        unit: convert(Math.round(base * factor), event.currency),
      };
    })
    .sort((a, b) => a.unit - b.unit);
  const [best, next] = offers;

  return (
    <>
      <div className="compareControls">
        <label className="marketBlock">
          <span>Section</span>
          <select
            value={block}
            onChange={(e) => choose(Number(e.target.value))}
          >
            {sections.map((name, i) => (
              <option key={name} value={i}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <div className="demoQty">
          <button
            aria-label="Remove a ticket"
            disabled={qty === 1}
            onClick={() => setQty(qty - 1)}
          >
            <Minus size={13} />
          </button>
          <b>{qty}</b>
          <button
            aria-label="Add a ticket"
            disabled={qty === 6}
            onClick={() => setQty(qty + 1)}
          >
            <Plus size={13} />
          </button>
        </div>
      </div>

      <p aria-live="polite" className="lowestSource">
        <b>
          {best.name} · {money(best.unit * qty)}
        </b>{" "}
        for {qty} {qty === 1 ? "ticket" : "tickets"}, saving{" "}
        {money((next.unit - best.unit) * qty)} vs next.
      </p>

      <table aria-label={"Sample offers for " + sections[block]}>
        <thead>
          <tr>
            <th>Marketplace</th>
            <th>Each</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {offers.map((o) => (
            <tr key={o.name}>
              <td>{o.name}</td>
              <td>{money(o.unit)}</td>
              <td>{money(o.unit * qty)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <small className="fineprint">
        Sample prices before fees. Rows may vary within the section.
      </small>
    </>
  );
}