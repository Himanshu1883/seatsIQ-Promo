import {
  artists,
  competitions,
  teams,
  venues,
  events,
  type CatalogEvent,
} from "./catalog";

export type Show = Pick<
  CatalogEvent,
  | "slug"
  | "title"
  | "date"
  | "time"
  | "venue"
  | "city"
  | "image"
  | "home"
  | "away"
  | "artist"
  | "competition"
  | "currency"
  | "trending"
> & { available?: number; price?: number; sample?: boolean };
export type Tile = {
  name: string;
  href: string;
  image: string;
  badge?: string;
  subtitle?: string;
  home?: string;
  away?: string;
};
export const performers = [
  ...artists,
  {
    slug: "jo-koy",
    name: "Jo Koy",
    image: "/images/artists/jo-koy.webp",
    category: "theatre",
    line: "Stand-up comedy",
  },
];
export const categories = [
  ["football", "Football", "/images/hero/football.jpg"],
  ["concerts", "Concerts", artists[0].image],
  ["motorsport", "Motorsport", competitions[7].image],
  ["tennis", "Tennis", competitions[8].image],
  ["rugby", "Rugby", competitions[9].image],
  ["comedy", "Comedy", "/images/artists/jo-koy.webp"],
].map(([slug, name, image]) => ({
  slug,
  name,
  image,
  href: "/category/" + slug,
}));
export const key = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || encodeURIComponent(s);
export const category = (e: Show) =>
  e.artist
    ? e.artist === "jo-koy"
      ? "comedy"
      : "concerts"
    : competitions.find((c) => c.slug === e.competition)?.category;
export function directory(shows: Show[]) {
  const clubs = teams.map((t) => ({
    name: t.name,
    href: "/team/" + t.slug,
    image: t.logo,
    badge: t.logo,
    subtitle: t.city,
  }));
  const leagues = competitions.map((c) => ({
    name: c.name,
    href: "/explore/" + c.slug,
    image: c.image,
    badge: c.logo,
  }));
  const acts = performers.map((a) => ({
    name: a.name,
    href: "/artist/" + a.slug,
    image: a.image,
    subtitle: a.line,
  }));
  const places = [...venues, ...shows, ...teams].map((x) => ({
    name: "venue" in x ? x.venue : x.name,
    city: x.city,
    image:
      "image" in x
        ? x.image
        : competitions.find((c) => c.slug === x.competition)!.image,
  }));
  const grounds = places
    .filter(
      (x, i) =>
        places.findIndex((y) => y.name === x.name && y.city === x.city) === i,
    )
    .map((x) => ({
      name: x.name,
      image: x.image,
      subtitle: x.city,
      href: "/venue/" + venueKey(x.name, x.city),
    }));
  const cities = [
    ...new Set([...shows.map((e) => e.city), ...places.map((p) => p.city)]),
  ].map((city) => ({
    name: city,
    href: "/city/" + key(city),
    image: grounds.find((g) => g.subtitle === city)!.image,
  }));
  const matches = shows
    .filter((e) => e.home && e.away)
    .map((e) => ({
      name: e.title,
      href: "/match/" + e.home + "-vs-" + e.away,
      image: e.image,
      subtitle: e.venue,
      home: e.home,
      away: e.away,
    }));
  return { clubs, leagues, acts, grounds, cities, matches, categories };
}
export const venueKey = (name: string, city: string) =>
  venues.find((v) => v.name === name && v.city === city)?.slug ??
  key(name + " " + city);
export function samples(): Show[] {
  return events.map(
    ({
      slug,
      title,
      date,
      time,
      venue,
      city,
      image,
      home,
      away,
      competition,
      artist,
      currency,
      trending,
      lowestAsk,
    }) => ({
      slug,
      title,
      date,
      time,
      venue,
      city,
      image,
      home,
      away,
      competition,
      artist,
      currency,
      trending,
      price: lowestAsk,
      sample: true,
    }),
  );
}
