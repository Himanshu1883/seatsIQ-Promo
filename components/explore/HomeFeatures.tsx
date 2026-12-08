import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Trophy,
  SlidersHorizontal,
} from "lucide-react";
import { category, type Show } from "@/content/discovery";
import { EventPicks } from "./EventPicks";

export function Picks({ shows }: { shows: Show[] }) {
  const groups = [
    ["Football", "football"],
    ["Concerts", "concerts"],
    ["Motorsport", "motorsport"],
    ["Tennis", "tennis"],
    ["Rugby", "rugby"],
    ["Comedy", "comedy"],
  ]
    .map(([label, slug]) => ({
      label,
      slug,
      items: shows.filter((e) => category(e) === slug).slice(0, 4),
    }))
    .filter((g) => g.items.length);
  return groups.length ? <EventPicks groups={groups} /> : null;
}
export function Why() {
  return (
    <section id="why-seatsiq" className="blockspace why">
      <div className="whyPhoto">
        <p className="kicker">Ticket comparison</p>
        <h2>Why SeatsIQ?</h2>
        <p className="whyIntro">
          A cheaper ticket in another stand doesn’t tell you much about the
          seats you want. SeatsIQ lets you compare marketplace prices for the
          same event and section.
        </p>
        <Link href="#compare-tickets" className="gold">
          Try a comparison <ArrowRight size={16} />
        </Link>
      </div>
      <div className="reasons">
        {[
          {
            icon: CalendarDays,
            title: "See which dates work",
            text: "Pick a city and a date range. The calendar highlights days with events that match your filters.",
          },
          {
            icon: SlidersHorizontal,
            title: "Compare the same section",
            text: "Choose a block once and see what each marketplace lists for it, with prices per ticket and for your group.",
          },
          {
            icon: Trophy,
            title: "See the cheapest source first",
            text: "The lowest offer appears at the top, along with the difference between it and the next best price.",
          },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title}>
            <Icon />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Planning() {
  return (
    <section id="plan-your-visit" className="blockspace">
      <h2>Plan your day out</h2>
      <div className="planning">
        {[
          [
            "01",
            "Choose a city",
            "See what’s on while you’re in town, from evening gigs to weekend fixtures.",
            "Browse cities",
            "/cities",
          ],
          [
            "02",
            "Get to know the venue",
            "Check the location and compare other dates at the same ground or arena.",
            "Find a venue",
            "/venues",
          ],
          [
            "03",
            "Check the details",
            "Review dates, seat types and prices, then confirm the details with the organiser before travelling.",
            "Read the FAQs",
            "/help",
          ],
        ].map(([number, title, text, cta, href]) => (
          <Link key={number} href={href}>
            <small>{number}</small>
            <h3>{title}</h3>
            <p>{text}</p>
            <strong>
              {cta}
              <ArrowRight size={16} />
            </strong>
          </Link>
        ))}
      </div>
    </section>
  );
}
