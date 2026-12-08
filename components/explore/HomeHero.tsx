"use client";
import { useState } from "react";
import Link from "next/link";

import { type Show } from "@/content/discovery";
import { Finder } from "./Finder";

const popular = [
  ["Premier League", "/explore/premier-league"],
  ["Champions League", "/explore/champions-league"],
  ["Formula 1", "/explore/formula-1"],
  ["Wimbledon", "/explore/wimbledon"],
  ["Oasis", "/artist/oasis"],
];
export function HomeHero({ shows }: { shows: Show[] }) {
  const [centered, change] = useState(false);
  return (
    <section
      className={"spotlight" + (centered ? " centeredHero" : "")}
      aria-label="Event search"
    >
      {/* The original slide sets the height at every breakpoint. */}
      <div
        className="wrap originalHero"
        inert={centered}
        aria-hidden={centered}
      >
        <p className="kicker">Football · Concerts · Live events</p>
        <h1>
          Find your next
          <br />
          <em>live event.</em>
        </h1>
        <Finder shows={shows} />
      </div>
      <div className="marketHero" inert={!centered} aria-hidden={!centered}>
        <h1>
          The whole ticket market.
          <br />
          <em>One search away.</em>
        </h1>
        <p>
          Compare prices across marketplaces for the same event and seating
          block. See the lowest offer first.
        </p>
        <Finder compact shows={shows} />
        <div className="popularLinks">
          <strong>Popular</strong>
          {popular.map(([text, url]) => (
            <Link key={url} href={url}>
              {text}
            </Link>
          ))}
        </div>
      </div>
      <div className="heroChoices" role="group" aria-label="Hero layout">
        {["Explore events", "Compare tickets"].map((name, index) => (
          <button
            key={name}
            aria-label={name}
            title={name}
            aria-pressed={centered === Boolean(index)}
            onClick={() => change(Boolean(index))}
          />
        ))}
      </div>
    </section>
  );
}
