import { competitions, teams, formatDate } from "./catalog";
import { category, key, venueKey, type Show } from "./discovery";
export function matchesSearch(e: Show, query: string, filter: string) {
  const type = category(e);
  if (filter && filter !== type) return false;
  if (!query.trim()) return true;
  const c = competitions.find((c) => c.slug === e.competition);
  const text = key(
    [
      e.title,
      e.city,
      e.venue,
      c?.name,
      c?.short,
      type,
      e.competition,
      formatDate(e.date),
    ].join(" "),
  );
  return key(query.trim())
    .split("-")
    .every((word) => text.includes(word));
}
export function suggest(shows: Show[], query: string, filter: string) {
  const results = new Map<
    string,
    { name: string; detail: string; href: string }
  >();
  const events = shows.filter((e) => matchesSearch(e, query, filter));
  const add = (name: string, detail: string, href: string) => {
    if (key(name).includes(key(query)))
      results.set(href, { name, detail, href });
  };
  for (const e of events) {
    for (const id of [e.home, e.away]) {
      const team = id && teams.find((t) => t.slug === id);
      if (team) add(team.name, "Club", "/team/" + id);
    }
    const league = competitions.find((c) => c.slug === e.competition);
    if (league) add(league.name, "Competition", "/explore/" + league.slug);
    if (e.artist)
      add(e.title.split(" — ")[0], "Performer", "/artist/" + e.artist);
    add(e.city, "City", "/city/" + key(e.city));
    add(e.venue, "Venue", "/venue/" + venueKey(e.venue, e.city));
  }
  const top = [...results.values()]
    .sort(
      (a, b) =>
        Number(key(b.name).startsWith(key(query))) -
        Number(key(a.name).startsWith(key(query))),
    )
    .slice(0, 3);
  return [
    ...top,
    ...events
      .slice(0, 5 - top.length)
      .map((e) => ({
        name: e.title,
        detail: formatDate(e.date),
        href: "/event/" + e.slug,
      })),
  ];
}
