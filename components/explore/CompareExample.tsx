"use client";
import { useCurrency } from "@/components/layout/Currency";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { formatDate } from "@/content/catalog";
import { areas, multipliers } from "@/content/profiles";
import type { Show } from "@/content/discovery";

export function CompareExample({ events }: { events: Show[] }) {
  const { convert, format: money } = useCurrency();
  const [qty, setQty] = useState(2);
  const [index, setIndex] = useState(0);
  const event = events[index] ?? events[0];
  if (!event) return null;

  const prices = multipliers.map((f) =>
    convert(Math.round(event.price! * f), event.currency),
  );
  const sections = areas(event.competition, event.artist);
  return (
    <section className="blockspace compareDemo" id="compare-tickets">
      <div className="compareIntro">
        <p className="kicker">How SeatsIQ works</p>
        <h2>What will the whole group pay?</h2>
        <p>
          A seat closer to the action might look like a small upgrade. Multiply
          the difference by four tickets and it can change your plans. SeatsIQ
          shows each section’s price per person alongside the group total.
        </p>
        <p>
          Try a match, a concert or a race. Change the ticket count to see how
          much each option would cost before fees.
        </p>
        <Link href="/explore">
          Browse all events <ArrowRight size={17} />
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
        <h3>{event.title}</h3>
        <small>
          {formatDate(event.date)} · {event.venue}
        </small>
        <div className="demoQty">
          <span>Tickets</span>
          <button
            aria-label="Remove a ticket"
            disabled={qty === 1}
            onClick={() => setQty(qty - 1)}
          >
            <Minus size={15} />
          </button>
          <b>{qty}</b>
          <button
            aria-label="Add a ticket"
            disabled={qty === 6}
            onClick={() => setQty(qty + 1)}
          >
            <Plus size={15} />
          </button>
        </div>
        <table>
          <thead>
            <tr>
              <th>Section</th>
              <th>Each</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {sections.map((section, i) => (
              <tr key={section}>
                <td>{section}</td>
                <td>{money(prices[i])}</td>
                <td>{money(prices[i] * qty)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p aria-live="polite">
          Moving from {sections[0]} to {sections[1]} adds{" "}
          <b>{money((prices[1] - prices[0]) * qty)}</b> for {qty}{" "}
          {qty === 1 ? "ticket" : "tickets"}.
        </p>
        <div className="demoEnd">
          <small>Sample prices · Fees excluded</small>
          <Link href={"/event/" + event.slug}>
            View event <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
