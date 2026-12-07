import { cache } from "react";
import schedule from "./epl.json";
import { teams, competitions } from "./catalog";
import { performers, samples, type Show } from "./discovery";

const dateAfter = (start: string, days: number) =>
  new Date(Date.parse(start) + days * 86400000).toISOString().slice(0, 10);
function fixture(
  home: string,
  away: string,
  date: string,
  time: string,
  competition: string,
  i: number,
): Show {
  const a = teams.find((t) => t.slug === home)!,
    b = teams.find((t) => t.slug === away)!;
  return {
    date,
    time,
    home,
    away,
    slug: home + "-vs-" + away,
    title: a.name + " vs " + b.name,
    city: a.city,
    venue: a.venue,
    competition,
    currency: a.competition === "premier-league" ? "GBP" : "EUR",
    image: "/images/matches/stadium-" + ((i % 6) + 1) + ".jpg",
    trending: teams.indexOf(a) < 6 && teams.indexOf(b) < 6,
  };
}
// Premier League fixture snapshot, 7 December 2026. All other schedules are illustrative.
// https://www.premierleague.com/en/news/4675097/all-380-fixtures-for-2026-27
function football() {
  const rows = schedule.map(([date, time, a, b], i) =>
    fixture(a, b, date, time, "premier-league", i),
  );
  const existing = samples().filter((e) => e.competition !== "premier-league");
  rows.push(...existing);
  const cups: Record<string, string[]> = {
    "champions-league": [
      "real-madrid",
      "bayern",
      "arsenal",
      "inter",
      "psg",
      "barcelona",
      "dortmund",
      "liverpool",
      "juventus",
      "atletico-madrid",
      "manchester-city",
      "napoli",
    ],
    "europa-league": [
      "porto",
      "lyon",
      "roma",
      "frankfurt",
      "feyenoord",
      "betis",
      "benfica",
      "psv",
      "lille",
      "freiburg",
      "sevilla",
      "atalanta",
    ],
  };
  for (const c of competitions.filter(
    (c) => c.category === "football" && c.slug !== "premier-league",
  )) {
    const ids =
      cups[c.slug] ??
      teams.filter((t) => t.competition === c.slug).map((t) => t.slug);
    const start =
      c.slug === "champions-league"
        ? "2027-01-20"
        : c.slug === "europa-league"
          ? "2027-01-21"
          : "2026-12-12";
    // Rotate a fixed field to avoid pairing a club twice in the same round.
    for (
      let round = 0;
      round < (cups[c.slug] ? 6 : 2 * (ids.length - 1));
      round++
    ) {
      for (let j = 0; j < ids.length / 2; j++) {
        let a = ids[j],
          b = ids[ids.length - 1 - j];
        if (
          round >= ids.length - 1 !==
          Boolean(((round % (ids.length - 1)) + j) % 2)
        )
          [a, b] = [b, a];
        const date = dateAfter(
          start,
          round * (cups[c.slug] ? 14 : 7) + (cups[c.slug] ? 0 : j % 2),
        );
        if (
          rows.some(
            (e) =>
              (e.home === a && e.away === b) ||
              (e.date === date &&
                [e.home, e.away].some((t) => t === a || t === b)),
          )
        )
          continue;
        rows.push(
          fixture(
            a,
            b,
            date,
            cups[c.slug] ? "20:00" : ["15:00", "17:30", "18:30", "20:45"][j],
            c.slug,
            round + j,
          ),
        );
      }
      ids.splice(1, 0, ids.pop()!);
    }
  }
  return rows;
}

const arenas = [
  ["London", "The O2"],
  ["Manchester", "AO Arena"],
  ["Glasgow", "OVO Hydro"],
  ["Dublin", "3Arena"],
  ["Paris", "Accor Arena"],
  ["Amsterdam", "Ziggo Dome"],
  ["Berlin", "Uber Arena"],
  ["Cologne", "Lanxess Arena"],
  ["Milan", "Unipol Forum"],
  ["Madrid", "Movistar Arena"],
  ["Barcelona", "Palau Sant Jordi"],
  ["Lisbon", "MEO Arena"],
  ["New York", "Madison Square Garden"],
  ["Chicago", "United Center"],
  ["Los Angeles", "Kia Forum"],
  ["Boston", "TD Garden"],
];
function tours() {
  return performers.flatMap((a, i) =>
    Array.from({ length: 12 }, (_, n): Show => {
      const [city, venue] = arenas[(i * 3 + n) % arenas.length];
      return {
        slug: a.slug + "-show-" + (n + 1),
        artist: a.slug,
        competition: a.slug,
        title: a.name + " — " + city,
        city,
        venue,
        date: dateAfter("2027-01-08", i * 17 + n * 4),
        time: a.slug === "jo-koy" ? "20:00" : "19:30",
        currency: ["London", "Manchester", "Glasgow"].includes(city)
          ? "GBP"
          : ["New York", "Chicago", "Los Angeles", "Boston"].includes(city)
            ? "USD"
            : "EUR",
        image: a.image,
        trending: n === 0,
      };
    }),
  );
}
function sports() {
  const rows: Show[] = [];
  function add(
    competition: string,
    title: string,
    date: string,
    time: string,
    city: string,
    venue: string,
    currency: Show["currency"],
  ) {
    const c = competitions.find((x) => x.slug === competition)!;
    rows.push({
      competition,
      title,
      city,
      venue,
      date,
      time,
      currency,
      image: c.image,
      slug: competition + "-" + date,
      trending: !rows.some((e) => e.competition === competition),
    });
  }
  const circuits = [
    ["Melbourne", "Albert Park"],
    ["Suzuka", "Suzuka Circuit"],
    ["Sakhir", "Bahrain International Circuit"],
    ["Miami", "Miami International Autodrome"],
    ["Monaco", "Circuit de Monaco"],
    ["Barcelona", "Circuit de Barcelona-Catalunya"],
    ["Silverstone", "Silverstone Circuit"],
    ["Spa", "Circuit de Spa-Francorchamps"],
    ["Monza", "Autodromo Nazionale Monza"],
    ["Singapore", "Marina Bay Street Circuit"],
    ["Austin", "Circuit of the Americas"],
    ["Abu Dhabi", "Yas Marina Circuit"],
  ];
  circuits.forEach(([city, venue], i) =>
    ["Qualifying", "Grand Prix"].forEach((session, j) =>
      add(
        "formula-1",
        city + " · " + session,
        dateAfter("2027-03-13", i * 21 + j),
        j ? "15:00" : "14:00",
        city,
        venue,
        city === "Silverstone" ? "GBP" : "EUR",
      ),
    ),
  );
  [
    "First round",
    "First round",
    "Second round",
    "Second round",
    "Third round",
    "Third round",
    "Fourth round",
    "Fourth round",
    "Quarter-finals",
    "Quarter-finals",
    "Ladies’ semi-finals",
    "Gentlemen’s semi-finals",
    "Ladies’ final",
    "Gentlemen’s final",
  ].forEach((name, i) =>
    add(
      "wimbledon",
      "Wimbledon · Day " + (i + 1) + " — " + name,
      dateAfter("2027-06-28", i),
      "13:30",
      "London",
      "All England Club",
      "GBP",
    ),
  );
  const nations = [
    ["England", "London", "Twickenham Stadium"],
    ["France", "Paris", "Stade de France"],
    ["Ireland", "Dublin", "Aviva Stadium"],
    ["Italy", "Rome", "Stadio Olimpico"],
    ["Scotland", "Edinburgh", "Murrayfield"],
    ["Wales", "Cardiff", "Principality Stadium"],
  ];
  ["05 14 23", "40 53 12", "03 42 51", "20 31 45", "01 25 34"].forEach(
    (round, i) =>
      round.split(" ").forEach((pair, j) => {
        const [name, city, venue] = nations[+pair[0]];
        add(
          "six-nations",
          name + " vs " + nations[+pair[1]][0],
          dateAfter("2027-02-06", [0, 7, 21, 35, 42][i] + (j === 2 ? 1 : 0)),
          ["14:15", "16:45", "15:00"][j],
          city,
          venue,
          ["France", "Ireland", "Italy"].includes(name) ? "EUR" : "GBP",
        );
        rows[rows.length - 1].slug += "-" + pair;
      }),
  );
  return rows;
}
const base: Record<string, number> = {
  "premier-league": 48,
  "champions-league": 78,
  "europa-league": 35,
  "formula-1": 110,
  wimbledon: 94,
  "six-nations": 64,
  metallica: 85,
  bts: 105,
  "jo-koy": 38,
};
export const feed = cache(async (): Promise<Show[]> => {
  const today = new Date().toISOString().slice(0, 10);
  return [...football(), ...sports(), ...tours()]
    .filter((e) => e.date >= today)
    .map((e) => {
      const seed = [...e.slug].reduce(
        (n, c) => (n * 31 + c.charCodeAt(0)) % 10007,
        0,
      );
      return {
        ...e,
        sample: true,
        available: 24 + (seed % 435),
        price:
          e.price ??
          (base[e.competition] ?? 42) + (seed % 87) + (e.trending ? 32 : 0),
      };
    })
    .sort(
      (a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time),
    );
});
