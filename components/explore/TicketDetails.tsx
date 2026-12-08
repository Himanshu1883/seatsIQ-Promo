"use client";
import { useCurrency } from "@/components/layout/Currency";
import Link from "next/link";
import { formatDate, teams } from "@/content/catalog";
import { areas, multipliers, profiles } from "@/content/profiles";
import type { Show } from "@/content/discovery";
export function TicketDetails({
  rows,
  title,
  slug,
  kind,
}: {
  rows: Show[];
  title: string;
  slug: string;
  kind: string;
}) {
  const { formatMoney, convert, code } = useCurrency();
  const first = rows[0];
  if (!first) return null;
  const team = teams.find((t) => t.slug === slug);
  const profile = profiles[team?.competition ?? slug];
  if (!profile) return null;
  const [intro, advice, question, answer] = profile;
  const names = areas(team?.competition ?? slug, first.artist);
  const cheapest = [
    [...rows].sort(
      (a, b) => convert(a.price!, a.currency) - convert(b.price!, b.currency),
    )[0],
  ];
  const inventory = rows.reduce((sum, e) => sum + (e.available ?? 0), 0);
  const opponents = team
    ? [...new Set(rows.map((e) => (e.home === slug ? e.away : e.home)))]
    : [];
  return (
    <section className="blockspace ticketDetails">
      <div className="reading">
        <div>
          <h2>About {title} tickets</h2>
          <p>
            {team
              ? team.name +
                " play at " +
                team.venue +
                " in " +
                team.city +
                ". Use the venue filter for home games, or choose another city to follow them on the road."
              : intro}
          </p>
          <h3>
            {kind === "artist"
              ? "Choosing a view for the show"
              : "Where to sit"}
          </h3>
          <p>{advice}</p>
        </div>
        <aside>
          <small>Sample availability</small>
          <strong>{inventory.toLocaleString("en-GB")} tickets</strong>
          <p>Across {rows.length} dates in this selection</p>
          {cheapest.map((e) => (
            <Link key={e.currency} href={"/event/" + e.slug}>
              <span>
                {e.city} · {formatDate(e.date)}
              </span>
              <b>From {formatMoney(e.price!, e.currency)} →</b>
            </Link>
          ))}
        </aside>
      </div>
      <h3>{title} ticket prices by section</h3>
      <p>
        Illustrative prices per person for{" "}
        <Link href={"/event/" + first.slug}>
          {first.title} on {formatDate(first.date)}
        </Link>
        . The examples exclude fees.
      </p>
      <div className="pricing">
        <table>
          <thead>
            <tr>
              <th>Section</th>
              <th>1 ticket</th>
              <th>2 tickets</th>
              <th>4 tickets</th>
            </tr>
          </thead>
          <tbody>
            {names.map((n, i) => (
              <tr key={n}>
                <th>{n}</th>
                {[1, 2, 4].map((q) => (
                  <td key={q}>
                    {formatMoney(
                      Math.round(first.price! * multipliers[i]),
                      first.currency,
                      q,
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="faq">
        <details>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
        <details>
          <summary>Which {title} dates have the lowest sample prices?</summary>
          {cheapest.map((e) => (
            <p key={e.slug}>
              <Link href={"/event/" + e.slug}>
                {e.title} · {formatDate(e.date)}
              </Link>{" "}
              starts at {formatMoney(e.price!, e.currency)} per person in {code}
              .
            </p>
          ))}
        </details>
      </div>
      {opponents.length > 0 && (
        <>
          <h3>{title} matchups</h3>
          <div className="opponents">
            {opponents.map((id) => {
              const e = rows.find((r) => r.home === id || r.away === id)!;
              return (
                <Link key={id} href={"/match/" + e.home + "-vs-" + e.away}>
                  {teams.find((t) => t.slug === id)?.name} →
                </Link>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
