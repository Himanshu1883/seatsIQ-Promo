import { CompareExample, MarketComparison } from "./CompareExample";
import { matchesSearch } from "@/content/search";
import { Finder } from "./Finder";
import { HomeHero } from "./HomeHero";
import { MatchBadges } from "./MatchBadges";
import { photo } from "@/content/photo";
import { Picks, Why, Planning } from "./HomeFeatures";
import { TicketDetails } from "./TicketDetails";
import { Guide } from "./Guide";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, CalendarDays } from "lucide-react";
import { Header } from "../layout/Header";
import { Footer } from "../layout/Footer";
import { SeatMap } from "../mocks/SeatMap";
import { Card, Listing, Rail, Recent, Remember } from "./Interactive";
import {
  directory,
  category,
  categories,
  key,
  venueKey,
  performers,
  type Show,
  type Tile,
} from "@/content/discovery";
import { competitions, teams, venues, formatDate } from "@/content/catalog";
import { feed } from "@/content/feed";

function TileLink({ item: t, mode }: { item: Tile; mode: string }) {
  return (
    <Link prefetch={false} className={"tile " + mode} href={t.href}>
      <div>
        <img
          loading="eager"
          decoding="async"
          src={t.badge || photo(t.image)}
          className={t.badge ? "badge" : ""}
          alt=""
        />
        {t.home && t.away && <MatchBadges event={t} />}
      </div>
      <strong>{t.name}</strong>
      {t.subtitle && <small>{t.subtitle}</small>}
    </Link>
  );
}
function Tiles({
  title,
  items,
  url,
  mode = "photo",
  grid = false,
}: {
  title: string;
  items: Tile[];
  url?: string;
  mode?: string;
  grid?: boolean;
}) {
  if (!items.length) return null;
  const cards = (grid ? items : items.slice(0, 10)).map((t) => (
    <TileLink key={t.href} item={t} mode={mode} />
  ));
  return grid ? (
    <section className="blockspace">
      <h2>{title}</h2>
      <div className={"tiles " + mode}>{cards}</div>
    </section>
  ) : (
    <Rail title={title} href={url} style={mode}>
      {cards}
    </Rail>
  );
}
function Trending({
  shows,
  title = "Trending events",
  url,
}: {
  shows: Show[];
  title?: string;
  url?: string;
}) {
  if (!shows.length) return null;
  return (
    <Rail title={title} href={url}>
      {shows.slice(0, 8).map((e) => (
        <Card e={e} key={e.slug} />
      ))}
    </Rail>
  );
}
function Help() {
  return (
    <section className="blockspace faq">
      <h2>Frequently asked questions</h2>
      {[
        [
          "How do I find an event?",
          "Search by team, artist, city or venue. Choose a date to open the event, then follow the venue link for more events at the same location.",
        ],
        [
          "How does SeatsIQ compare marketplace prices?",
          "Choose an event, a seating section and a ticket count. We rank sample marketplace offers for that selection by price, lowest first. The starting price is the lowest sample price per ticket across sections. Fees are excluded.",
        ],
        [
          "Can I book tickets here?",
          "SeatsIQ helps you compare events. This preview does not accept payments or reserve seats. Check official event announcements before making plans.",
        ],
        [
          "Where is my viewing history stored?",
          "Recent events are stored in this browser only. You can clear the list on the Recently viewed page.",
        ],
      ].map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}
export async function Discovery({
  path = "/",
  query = "",
  filter = "",
}: {
  path?: string;
  query?: string;
  filter?: string;
}) {
  const shows = await feed();
  const { clubs, leagues, acts, grounds, cities, matches } = directory(shows);
  const home = path === "/";
  const [, kind, slug] = path.split("/");
  const hot = [...shows].sort(
    (a, b) => Number(!!b.trending) - Number(!!a.trending),
  );
  const collections: Record<string, [string, Tile[], string]> = {
    competitions: ["Competitions", leagues, "crest"],
    clubs: ["Football clubs", clubs, "crest"],
    artists: ["Artists", acts, "portrait"],
    cities: ["Cities", cities, "photo"],
    venues: ["Venues", grounds, "photo"],
    matches: ["Football matches", matches, "photo"],
    sports: [
      "Sports",
      categories.filter((c) => !["comedy", "concerts"].includes(c.slug)),
      "photo",
    ],
  };
  const paths: Record<string, string> = {
    explore: "All events",

    recent: "Recently viewed",
    help: "Help centre",
    trending: "Trending events",
  };
  const collection = Object.hasOwn(collections, kind)
    ? collections[kind]
    : undefined;
  const act = performers.find((a) => a.slug === slug);
  const team = teams.find((t) => t.slug === slug);
  const league = competitions.find((c) => c.slug === slug);
  const event = shows.find((e) => e.slug === slug);
  const entity: Tile | undefined = [
    ...clubs,
    ...leagues,
    ...acts,
    ...grounds,
    ...cities,
    ...matches,
    ...categories,
  ].find((t) => t.href === path);
  const title = home
    ? ""
    : slug
      ? (entity?.name ?? (kind === "event" ? event?.title : undefined))
      : (collection?.[0] ??
        (Object.hasOwn(paths, kind) ? paths[kind] : undefined));
  if (!home && !title) notFound();
  const match = (s: string) => key(s).includes(key(query));
  const rows = shows.filter((e) => {
    switch (kind) {
      case "team":
        return e.home === slug || e.away === slug;
      case "artist":
        return e.artist === slug;
      case "category":
        return category(e) === slug;
      case "explore":
        return slug ? e.competition === slug : matchesSearch(e, query, filter);
      case "city":
        return key(e.city) === slug;
      case "venue":
        return venueKey(e.venue, e.city) === slug;
      case "match":
        return e.home + "-vs-" + e.away === slug;

      default:
        return true;
    }
  });
  const comp =
    league?.slug ?? team?.competition ?? act?.slug ?? rows[0]?.competition;
  const parent = (
    {
      team: "clubs",
      artist: "artists",
      explore: "competitions",
      venue: "venues",
      city: "cities",
      match: "matches",
    } as Record<string, string>
  )[kind];
  const backdrop =
    event?.image ??
    (team
      ? competitions.find((c) => c.slug === team.competition)?.image
      : entity?.image) ??
    "/images/hero/stadium-wide.jpg";
  const venue = venues.find((v) => v.slug === slug);
  const subtitle = team
    ? [team.city, team.venue].join(" · ")
    : (act?.line ??
      (venue
        ? venue.city + " · Capacity " + venue.capacity
        : entity?.subtitle));
  const relatedClubs = clubs
    .filter(
      (_, i) =>
        (teams[i].competition === comp && kind !== "venue") ||
        rows.some((e) => [e.home, e.away].includes(teams[i].slug)),
    )
    .filter((t) => t.href !== path);
  return (
    <>
      <Header />
      <main id="main">
        {home ? (
          <HomeHero shows={shows} />
        ) : (
          <section
            className="banner"
            style={{
              backgroundImage:
                "linear-gradient(90deg,#091317f7,#091317b8 55%,#09131744),url(" +
                photo(backdrop, 1600) +
                ")",
            }}
          >
            <div className="wrap">
              <nav>
                <Link href="/">Home</Link> /{" "}
                {parent && slug && (
                  <>
                    <Link href={"/" + parent}>{collections[parent][0]}</Link>{" "}
                    /{" "}
                  </>
                )}
                {kind === "event" && event && (
                  <>
                    <Link
                      href={
                        (event.artist ? "/artist/" : "/explore/") +
                        event.competition
                      }
                    >
                      {performers.find((a) => a.slug === event.artist)?.name ??
                        competitions.find((c) => c.slug === event.competition)
                          ?.name}
                    </Link>{" "}
                    /{" "}
                  </>
                )}
                {title}
              </nav>
              <div className="flex items-center gap-5">
                {entity?.badge && (
                  <img className="mark" src={entity.badge} alt="" />
                )}
                <h1>
                  {title}
                  {slug &&
                  ["team", "artist", "explore", "match", "category"].includes(
                    kind,
                  )
                    ? " tickets"
                    : ""}
                </h1>
              </div>
              {kind === "explore" && !slug && (
                <Finder
                  key={query + "-" + filter}
                  shows={shows}
                  compact
                  query={query}
                  filter={filter}
                />
              )}
              {kind === "event" && event ? (
                <div className="where">
                  <span>
                    <CalendarDays />
                    {formatDate(event.date)} · {event.time || "Time TBC"}
                  </span>
                  <Link href={"/venue/" + venueKey(event.venue, event.city)}>
                    <MapPin />
                    {event.venue}
                  </Link>
                  <Link href={"/city/" + key(event.city)}>{event.city}</Link>
                </div>
              ) : (
                subtitle && <p>{subtitle}</p>
              )}
            </div>
          </section>
        )}
        <div className="wrap">
          <div className="sample">
            Preview · All prices and availability are simulated. Only Premier
            League dates use a published schedule. Other events are examples.
          </div>
          {home ? (
            <>
              <Tiles
                title="Top competitions"
                items={leagues}
                url="/competitions"
                mode="crest"
              />
              <Trending shows={hot} url="/trending" />
              <Recent shows={shows} />

              <Tiles
                title="Top football clubs"
                items={clubs}
                url="/clubs"
                mode="crest"
              />
              <Tiles
                title="Top artists"
                items={acts}
                url="/artists"
                mode="portrait"
              />
              <Tiles
                title="Top football matches"
                items={matches}
                url="/matches"
              />
              <Picks shows={shows} />
              <Tiles title="Top cities" items={cities} url="/cities" />
              <Tiles title="Popular venues" items={grounds} url="/venues" />
              <Tiles title="Browse by category" items={categories} />

              <CompareExample
                events={["football", "concerts", "motorsport"].flatMap((type) =>
                  shows
                    .filter((e) => category(e) === type && e.price)
                    .slice(0, 1),
                )}
              />
              <Help />
              <Why />
              <Planning />
            </>
          ) : kind === "event" && event ? (
            <>
              <Remember slug={event.slug} />
              <section className="comparison">
                <div>
                  <div className="map">
                    {event.home && event.away ? (
                      <>
                        <SeatMap animated={false} />
                        <small>Illustrative seating plan</small>
                      </>
                    ) : (
                      <img src={photo(event.image)} alt="" />
                    )}
                  </div>
                  <div className="controls">
                    {[event.home, event.away]
                      .map((s) => teams.find((t) => t.slug === s))
                      .filter(Boolean)
                      .map((t) => (
                        <Link key={t!.slug} href={"/team/" + t!.slug}>
                          {t!.name} →
                        </Link>
                      ))}
                  </div>
                </div>
                <div>
                  <div className="demoBox eventMarkets">
                    <h2>Compare marketplace prices</h2>
                    <MarketComparison key={event.slug} event={event} />
                  </div>
                  <Link
                    className="gold mt-5"
                    href={
                      (event.artist ? "/artist/" : "/explore/") +
                      event.competition
                    }
                  >
                    See all dates →
                  </Link>
                </div>
              </section>
              <Guide
                title={event.title}
                rows={[event]}
                kind="event"
                slug={event.slug}
              />
              <Trending
                title="More events"
                shows={shows
                  .filter((e) => e !== event)
                  .sort(
                    (a, b) =>
                      Number(b.competition === event.competition) -
                      Number(a.competition === event.competition),
                  )}
              />
              <Help />
            </>
          ) : collection ? (
            <>
              <Tiles
                title={"Browse " + title?.toLowerCase()}
                items={collection[1]}
                mode={collection[2]}
                grid
              />
              {!collection[1].length && <Listing shows={[]} />}
            </>
          ) : kind === "help" ? (
            <Help />
          ) : kind === "recent" ? (
            <Recent full shows={shows} />
          ) : (
            <>
              {kind === "explore" && !slug && query && !filter && (
                <Tiles
                  title="Matching destinations"
                  items={[
                    ...clubs,
                    ...acts,
                    ...leagues,
                    ...grounds,
                    ...cities,
                    ...categories,
                  ].filter((t) => match(t.name))}
                  grid
                />
              )}
              {kind === "category" && (
                <>
                  <Tiles
                    title="Competitions"
                    items={leagues.filter(
                      (_, i) => competitions[i].category === slug,
                    )}
                    mode="crest"
                  />
                  <Tiles
                    title="Performers"
                    items={acts.filter(
                      (_, i) =>
                        (performers[i].category === "music"
                          ? "concerts"
                          : "comedy") === slug,
                    )}
                    mode="portrait"
                  />
                </>
              )}
              {league && (
                <Tiles
                  title="Popular clubs"
                  items={relatedClubs}
                  mode="crest"
                />
              )}
              {(league || act) && rows.length > 1 && (
                <Trending
                  title={"Featured " + title + " dates"}
                  shows={hot.filter((e) => e.competition === slug).slice(0, 6)}
                />
              )}
              {kind === "city" && (
                <>
                  <Trending title={"Trending in " + title} shows={rows} />
                  <Trending
                    title="This week"
                    shows={rows.filter(
                      (e) => Date.parse(e.date) - Date.now() < 7 * 86400000,
                    )}
                  />
                  <Trending
                    title="Concerts"
                    shows={rows.filter((e) => e.artist)}
                  />
                </>
              )}
              {kind === "trending" ? (
                <Trending title="Featured dates" shows={hot} />
              ) : null}
              <Listing
                key={path + query + filter}
                shows={rows}
                title={
                  kind === "explore" && !slug && query
                    ? "Events matching “" + query + "”"
                    : team
                      ? "Fixtures"
                      : act
                        ? act.slug === "jo-koy"
                          ? "Comedy shows"
                          : "Tour dates"
                        : kind === "match"
                          ? "Head-to-head fixtures"
                          : league
                            ? "Upcoming " + league.name + " events"
                            : "Upcoming events"
                }
              />
              {(team || league || act) && (
                <TicketDetails
                  title={title!}
                  kind={kind}
                  slug={slug}
                  rows={rows}
                />
              )}
              {act && (
                <Tiles
                  title="More artists"
                  items={acts.filter((t) => t.href !== path)}
                  mode="portrait"
                />
              )}
              {(team ||
                kind === "match" ||
                kind === "city" ||
                kind === "venue") && (
                <Tiles
                  title="Related clubs"
                  items={
                    kind === "city"
                      ? clubs.filter((t) => key(t.subtitle) === slug)
                      : relatedClubs
                  }
                  mode="crest"
                />
              )}
              {slug && kind !== "venue" && (
                <Tiles
                  title="Venues"
                  items={grounds.filter((t) =>
                    kind === "city"
                      ? key(t.subtitle) === slug
                      : team
                        ? t.name === team.venue
                        : rows.some((e) => e.venue === t.name),
                  )}
                />
              )}
              {kind === "venue" && (
                <Tiles
                  title="More venues"
                  items={grounds.filter((t) => t.href !== path)}
                />
              )}
              {!slug && <Tiles title="Browse by category" items={categories} />}
              {slug && (
                <Guide title={title!} rows={rows} slug={slug} kind={kind} />
              )}
              {league && relatedClubs.length > 0 && (
                <Tiles
                  title={league.name + " clubs"}
                  items={relatedClubs}
                  mode="crest"
                  grid
                />
              )}
              {kind === "match" &&
                [rows[0]?.home, rows[0]?.away].map(
                  (id) =>
                    id && (
                      <Trending
                        key={id}
                        title={
                          (teams.find((t) => t.slug === id)?.name ?? "Club") +
                          " fixtures"
                        }
                        shows={shows.filter(
                          (e) =>
                            !rows.includes(e) &&
                            (e.home === id || e.away === id),
                        )}
                      />
                    ),
                )}
              {slug && <Help />}
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
