"use client";
import { useCurrency } from "@/components/layout/Currency";
import Link from "next/link";
import { teams, formatDate } from "@/content/catalog";
import { type Show, key, venueKey } from "@/content/discovery";

export function Guide({
  title,
  rows,
  kind,
  slug,
}: {
  title: string;
  rows: Show[];
  kind: string;
  slug: string;
}) {
  const { format, convert, code } = useCurrency();
  const first = rows[0],
    last = rows.at(-1);
  const places = new Set(rows.map((e) => e.venue)),
    cities = new Set(rows.map((e) => e.city));
  const prices = rows
    .filter((e) => e.price)
    .map((e) => convert(e.price!, e.currency));
  const football = first?.home && first.away;
  const team = teams.find((t) => t.slug === slug);
  const epl = slug === "premier-league";
  const other = kind === "event" || kind === "match";
  const home = rows.filter((e) => e.home === slug).length;
  return (
    <section className="blockspace guide">
      <h2>{epl ? "Premier League 2026/27" : title + " guide"}</h2>
      {epl && (
        <p>
          Each of the 20 clubs plays 19 home and 19 away games. The season runs
          across 38 rounds, with 380 matches in total. The final round is
          scheduled for 23 May 2027.
        </p>
      )}
      {first ? (
        <>
          <div className="facts">
            <div>
              <small>{other ? "Event date" : "Next date"}</small>
              <b>{formatDate(first.date)}</b>
            </div>
            {other ? (
              <>
                <div>
                  <small>Local time</small>
                  <b>{first.time || "To be confirmed"}</b>
                </div>
                <div>
                  <small>Venue</small>
                  <b>
                    <Link href={"/venue/" + venueKey(first.venue, first.city)}>
                      {first.venue}
                    </Link>
                  </b>
                </div>
              </>
            ) : (
              <>
                <div>
                  <small>{football ? "Matches" : "Events"}</small>
                  <b>{rows.length}</b>
                </div>
                {team ? (
                  <>
                    <div>
                      <small>Home</small>
                      <b>{home}</b>
                    </div>
                    <div>
                      <small>Away</small>
                      <b>{rows.length - home}</b>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <small>Venues</small>
                      <b>{places.size}</b>
                    </div>
                    <div>
                      <small>Cities</small>
                      <b>{cities.size}</b>
                    </div>
                  </>
                )}
              </>
            )}
            {prices.length > 0 && (
              <div>
                <small>
                  {first.sample ? "Sample prices" : "Starting prices"} · {code}
                </small>
                <b>
                  {format(Math.min(...prices))}
                  {Math.max(...prices) > Math.min(...prices)
                    ? " – " + format(Math.max(...prices))
                    : ""}
                </b>
              </div>
            )}
          </div>
          <p>
            {other ? "Plan your visit to " : "Next up is "}
            <Link href={"/event/" + first.slug}>{first.title}</Link> at{" "}
            <Link href={"/venue/" + venueKey(first.venue, first.city)}>
              {first.venue}
            </Link>{" "}
            in <Link href={"/city/" + key(first.city)}>{first.city}</Link>.{" "}
            {last &&
              last.date !== first.date &&
              "Dates in this selection run through " +
                formatDate(last.date) +
                "."}
          </p>
          {football && (
            <p>
              Check whether your section is for home or away supporters before
              choosing seats. Confirm the kick-off time before booking travel,
              as broadcast selections and cup ties can move a fixture.
            </p>
          )}
          {first.competition === "premier-league" && (
            <p>
              Check the{" "}
              <a href="https://www.premierleague.com/en/news/4675097/all-380-fixtures-for-2026-27">
                Premier League fixture list
              </a>{" "}
              for schedule changes. Kick-off times are shown in UK time.
            </p>
          )}
          <div className="faq">
            <details>
              <summary>When is the next {title} event?</summary>
              <p>
                {first.title} is scheduled for {formatDate(first.date)}
                {first.time ? " at " + first.time : ""}. Check the event details
                before travelling.
              </p>
            </details>
            <details>
              <summary>
                {football
                  ? "How do I choose a section?"
                  : "What should I check before buying tickets?"}
              </summary>
              <p>
                {football
                  ? "Use the venue’s seating plan to check your stand, block and entrance. Look for restricted views, supporter restrictions and whether the seats are together."
                  : "Check the age policy, doors and start times, accessible entry and whether the ticket is seated or standing. Confirm transfer deadlines and any mobile ticket requirements."}
              </p>
            </details>
          </div>
        </>
      ) : (
        <p>
          {team
            ? team.name +
              " play home games at " +
              team.venue +
              " in " +
              team.city +
              ". "
            : ""}
          There are no confirmed dates in this catalog for {title}.{" "}
          <Link href="/explore">Find other upcoming events</Link>.
        </p>
      )}
    </section>
  );
}
