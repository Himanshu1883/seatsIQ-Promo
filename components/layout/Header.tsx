import { feed } from "@/content/feed";
import { competitions, teams, formatShortDate } from "@/content/catalog";
import {
  categories,
  directory,
  key,
  venueKey,
  type Show,
} from "@/content/discovery";
import { Navigation } from "./Navigation";

type Destination = {
  name: string;
  href: string;
  image?: string;
  note?: string;
};
export type Group = Destination & { heading: string; items: Destination[] };
export type MenuData = {
  label: string;
  href: string;
  caption: string;
  groups: Group[];
};
function buildMenus(shows: Show[]): MenuData[] {
  const { cities, grounds, acts } = directory(shows);
  const eventLinks = (list: Show[]) =>
    list.slice(0, 8).map((e) => {
      const d = formatShortDate(e.date);
      return {
        name: e.title,
        href: "/event/" + e.slug,
        note: d.day + " " + d.month,
      };
    });
  const football = competitions
    .filter((c) => c.category === "football")
    .map((c) => ({
      name: c.name,
      href: "/explore/" + c.slug,
      image: c.logo,
      heading: "Clubs",
      items: teams
        .filter(
          (t) =>
            t.competition === c.slug ||
            shows.some(
              (e) =>
                e.competition === c.slug &&
                (e.home === t.slug || e.away === t.slug),
            ),
        )
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((t) => ({ name: t.name, image: t.logo, href: "/team/" + t.slug })),
    }));
  const performers = acts.map((a) => ({
    ...a,
    heading: "Upcoming shows",
    items: eventLinks(shows.filter((e) => "/artist/" + e.artist === a.href)),
  }));
  const sports = competitions
    .filter((c) => c.category !== "football")
    .map((c) => ({
      name: c.name,
      image: c.image,
      href: "/explore/" + c.slug,
      heading: "Upcoming events",
      items: eventLinks(shows.filter((e) => e.competition === c.slug)),
    }));
  const byCity = cities
    .map((c) => ({
      ...c,
      events: shows.filter((e) => "/city/" + key(e.city) === c.href),
    }))
    .filter((c) => c.events.length)
    .sort((a, b) => b.events.length - a.events.length);
  return [
    {
      label: "Football",
      href: "/category/football",
      caption: "Competitions",
      groups: football,
    },
    {
      label: "Concerts",
      href: "/category/concerts",
      caption: "Artists",
      groups: performers.filter((a) => a.href !== "/artist/jo-koy"),
    },
    {
      label: "Sports",
      href: "/sports",
      caption: "Sports",
      groups: [
        ...sports,
        {
          name: "Football",
          href: categories[0].href,
          image: categories[0].image,
          heading: "Competitions",
          items: football.map(({ name, href, image }) => ({
            name,
            href,
            image,
          })),
        },
      ],
    },
    {
      label: "Comedy",
      href: "/category/comedy",
      caption: "Comedians",
      groups: performers.filter((a) => a.href === "/artist/jo-koy"),
    },
    {
      label: "Cities",
      href: "/cities",
      caption: "Popular cities",
      groups: byCity.slice(0, 18).map((c) => ({
        name: c.name,
        href: c.href,
        heading: "Upcoming events",
        items: eventLinks(c.events),
      })),
    },
    {
      label: "Venues",
      href: "/venues",
      caption: "By city",
      groups: byCity.slice(0, 18).map((c) => ({
        name: c.name,
        href: c.href,
        heading: "Venues",
        items: grounds
          .filter(
            (g) =>
              g.subtitle === c.name &&
              c.events.some(
                (e) => g.href === "/venue/" + venueKey(e.venue, e.city),
              ),
          )
          .map((g) => ({ name: g.name, href: g.href })),
      })),
    },
  ];
}
export async function Header() {
  return <Navigation menus={buildMenus(await feed())} />;
}
