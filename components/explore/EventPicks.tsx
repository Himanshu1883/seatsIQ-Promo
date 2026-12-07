"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Show } from "@/content/discovery";
import { Card } from "./Interactive";
export function EventPicks({
  groups,
}: {
  groups: { label: string; slug: string; items: Show[] }[];
}) {
  const [index, select] = useState(0);
  const current = groups[index] ?? groups[0];
  return (
    <section className="blockspace nextDates">
      <h2>Coming up next</h2>
      <div role="group" aria-label="Choose an event category">
        {groups.map((g, i) => (
          <button
            key={g.slug}
            aria-pressed={current === g}
            onClick={() => select(i)}
          >
            {g.label}
          </button>
        ))}
      </div>
      <div className="picksGrid" aria-live="polite" key={current.slug}>
        {current.items.map((e) => (
          <Card key={e.slug} e={e} />
        ))}
      </div>
      <Link href={"/category/" + current.slug}>
        {current.slug === "concerts"
          ? "All concerts"
          : "All " + current.label.toLowerCase() + " events"}{" "}
        <ArrowRight size={16} />
      </Link>
    </section>
  );
}
