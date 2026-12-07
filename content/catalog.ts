/** Market-discovery catalog for the marketing site.
 * Entity names, competitions and venues mirror SeatsIQ coverage.
 * Price / listing figures are illustrative snapshots for the promo UI.
 */

export type Category = "football" | "motorsport" | "tennis" | "rugby" | "music" | "theatre";

export type Competition = {
  slug: string;
  name: string;
  short: string;
  category: Category;
  line: string;
  image: string;
  logo?: string;
  eventsTracked: number;
  marketplaces: number;
};

export type Team = {
  slug: string;
  name: string;
  competition: string;
  city: string;
  venue: string;
  logo: string;
};

export type Venue = {
  slug: string;
  name: string;
  city: string;
  country: string;
  capacity: string;
  image: string;
  competition: string;
};

export type CatalogEvent = {
  slug: string;
  title: string;
  competition: string;
  home?: string;
  away?: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  image: string;
  listings: number;
  marketplaces: number;
  lowestAsk: number;
  medianAsk: number;
  currency: "GBP" | "EUR" | "USD";
  trending?: boolean;
  artist?: string;
};

export type Artist = {
  slug: string;
  name: string;
  category: "music" | "theatre";
  line: string;
  image: string;
  shows: number;
};

export const competitions: Competition[] = [
  {
    slug: "premier-league",
    name: "Premier League",
    short: "EPL",
    category: "football",
    line: "Every fixture, every tracked source",
    image: "/images/coverage/premier-league.jpg",
    logo: "/images/competitions/premier-league.webp",
    eventsTracked: 380,
    marketplaces: 13,
  },
  {
    slug: "champions-league",
    name: "UEFA Champions League",
    short: "UCL",
    category: "football",
    line: "Group stage to the final",
    image: "/images/coverage/champions-league.jpg",
    logo: "/images/competitions/champions-league.webp",
    eventsTracked: 210,
    marketplaces: 12,
  },
  {
    slug: "laliga",
    name: "La Liga",
    short: "La Liga",
    category: "football",
    line: "Spain’s top flight",
    image: "/images/hero/stadium-wide.jpg",
    logo: "/images/competitions/laliga.webp",
    eventsTracked: 340,
    marketplaces: 11,
  },
  {
    slug: "serie-a",
    name: "Serie A",
    short: "Serie A",
    category: "football",
    line: "Italy’s top flight",
    image: "/images/hero/football.jpg",
    logo: "/images/competitions/serie-a.webp",
    eventsTracked: 320,
    marketplaces: 11,
  },
  {
    slug: "bundesliga",
    name: "Bundesliga",
    short: "Bundesliga",
    category: "football",
    line: "Germany’s top flight",
    image: "/images/coverage/fans.jpg",
    logo: "/images/competitions/bundesliga.webp",
    eventsTracked: 280,
    marketplaces: 10,
  },
  {
    slug: "ligue-1",
    name: "Ligue 1",
    short: "Ligue 1",
    category: "football",
    line: "France’s top flight",
    image: "/images/hero/crowd-tiers.jpg",
    logo: "/images/competitions/ligue-1.webp",
    eventsTracked: 260,
    marketplaces: 10,
  },
  {
    slug: "europa-league",
    name: "Europa League",
    short: "UEL",
    category: "football",
    line: "European club football",
    image: "/images/matches/stadium-4.jpg",
    logo: "/images/competitions/europa-league.webp",
    eventsTracked: 180,
    marketplaces: 10,
  },
  {
    slug: "formula-1",
    name: "Formula 1",
    short: "F1",
    category: "motorsport",
    line: "Grandstands across the calendar",
    image: "/images/coverage/formula-1.jpg",
    eventsTracked: 48,
    marketplaces: 8,
  },
  {
    slug: "wimbledon",
    name: "Wimbledon",
    short: "Wimbledon",
    category: "tennis",
    line: "The Championships",
    image: "/images/matches/stadium-5.jpg",
    eventsTracked: 120,
    marketplaces: 7,
  },
  {
    slug: "six-nations",
    name: "Six Nations",
    short: "6 Nations",
    category: "rugby",
    line: "International rugby",
    image: "/images/coverage/rugby.png",
    eventsTracked: 30,
    marketplaces: 6,
  },
];

export const teams: Team[] = [
  { slug: "arsenal", name: "Arsenal", competition: "premier-league", city: "London", venue: "Emirates Stadium", logo: "/images/teams/arsenal.webp" },
  { slug: "chelsea", name: "Chelsea", competition: "premier-league", city: "London", venue: "Stamford Bridge", logo: "/images/teams/chelsea.webp" },
  { slug: "liverpool", name: "Liverpool", competition: "premier-league", city: "Liverpool", venue: "Anfield", logo: "/images/teams/liverpool.webp" },
  { slug: "manchester-united", name: "Manchester United", competition: "premier-league", city: "Manchester", venue: "Old Trafford", logo: "/images/teams/man-utd.webp" },
  { slug: "manchester-city", name: "Manchester City", competition: "premier-league", city: "Manchester", venue: "Etihad Stadium", logo: "/images/teams/man-city.webp" },
  { slug: "tottenham", name: "Tottenham Hotspur", competition: "premier-league", city: "London", venue: "Tottenham Hotspur Stadium", logo: "/images/teams/tottenham.webp" },
  { slug: "newcastle", name: "Newcastle United", competition: "premier-league", city: "Newcastle", venue: "St James' Park", logo: "/images/teams/newcastle.webp" },
  { slug: "aston-villa", name: "Aston Villa", competition: "premier-league", city: "Birmingham", venue: "Villa Park", logo: "/images/teams/aston-villa.webp" },
{"slug":"fulham","name":"Fulham","city":"London","venue":"Craven Cottage","logo":"/images/teams/fulham.webp","competition":"premier-league"},
{"slug":"brentford","name":"Brentford","city":"London","venue":"Gtech Community Stadium","logo":"/images/teams/brentford.webp","competition":"premier-league"},
{"slug":"ipswich","name":"Ipswich Town","city":"Ipswich","venue":"Portman Road","logo":"/images/teams/ipswich.webp","competition":"premier-league"},
{"slug":"leeds","name":"Leeds United","city":"Leeds","venue":"Elland Road","logo":"/images/teams/leeds.png","competition":"premier-league"},
{"slug":"bournemouth","name":"AFC Bournemouth","city":"Bournemouth","venue":"Vitality Stadium","logo":"/images/teams/bournemouth.webp","competition":"premier-league"},
{"slug":"brighton","name":"Brighton & Hove Albion","city":"Brighton","venue":"Amex Stadium","logo":"/images/teams/brighton.webp","competition":"premier-league"},
{"slug":"everton","name":"Everton","city":"Liverpool","venue":"Hill Dickinson Stadium","logo":"/images/teams/everton.webp","competition":"premier-league"},
{"slug":"sunderland","name":"Sunderland","city":"Sunderland","venue":"Stadium of Light","logo":"/images/teams/sunderland.svg","competition":"premier-league"},
{"slug":"forest","name":"Nottingham Forest","city":"Nottingham","venue":"City Ground","logo":"/images/teams/forest.webp","competition":"premier-league"},
{"slug":"coventry","name":"Coventry City","city":"Coventry","venue":"Coventry Building Society Arena","logo":"/images/teams/coventry.svg","competition":"premier-league"},
{"slug":"palace","name":"Crystal Palace","city":"London","venue":"Selhurst Park","logo":"/images/teams/palace.webp","competition":"premier-league"},
{"slug":"hull","name":"Hull City","city":"Hull","venue":"MKM Stadium","logo":"/images/teams/hull.webp","competition":"premier-league"},
  { slug: "barcelona", name: "FC Barcelona", competition: "laliga", city: "Barcelona", venue: "Spotify Camp Nou", logo: "/images/teams/barcelona.webp" },
  { slug: "real-madrid", name: "Real Madrid", competition: "laliga", city: "Madrid", venue: "Santiago Bernabéu", logo: "/images/teams/real-madrid.webp" },
  { slug: "atletico-madrid", name: "Atlético Madrid", competition: "laliga", city: "Madrid", venue: "Cívitas Metropolitano", logo: "/images/teams/atletico-madrid.webp" },
  { slug: "bayern", name: "Bayern Munich", competition: "bundesliga", city: "Munich", venue: "Allianz Arena", logo: "/images/teams/bayern.webp" },
  { slug: "dortmund", name: "Borussia Dortmund", competition: "bundesliga", city: "Dortmund", venue: "Signal Iduna Park", logo: "/images/teams/dortmund.webp" },
  { slug: "leverkusen", name: "Bayer Leverkusen", competition: "bundesliga", city: "Leverkusen", venue: "BayArena", logo: "/images/teams/leverkusen.webp" },
  { slug: "inter", name: "Inter Milan", competition: "serie-a", city: "Milan", venue: "San Siro", logo: "/images/teams/inter.webp" },
  { slug: "ac-milan", name: "AC Milan", competition: "serie-a", city: "Milan", venue: "San Siro", logo: "/images/teams/ac-milan.webp" },
  { slug: "juventus", name: "Juventus", competition: "serie-a", city: "Turin", venue: "Allianz Stadium", logo: "/images/teams/juventus.webp" },
  { slug: "napoli", name: "SSC Napoli", competition: "serie-a", city: "Naples", venue: "Stadio Diego Armando Maradona", logo: "/images/teams/napoli.webp" },
  { slug: "roma", name: "AS Roma", competition: "serie-a", city: "Rome", venue: "Stadio Olimpico", logo: "/images/teams/roma.webp" },
  { slug: "psg", name: "Paris Saint-Germain", competition: "ligue-1", city: "Paris", venue: "Parc des Princes", logo: "/images/teams/psg.webp" },
{"slug":"bilbao","name":"Athletic Club","city":"Bilbao","venue":"San Mamés","competition":"laliga","logo":"/images/teams/bilbao.webp"},
{"slug":"betis","name":"Real Betis","city":"Seville","venue":"Benito Villamarín","competition":"laliga","logo":"/images/teams/betis.webp"},
{"slug":"valencia","name":"Valencia CF","city":"Valencia","venue":"Mestalla","competition":"laliga","logo":"/images/teams/valencia.webp"},
{"slug":"villarreal","name":"Villarreal CF","city":"Villarreal","venue":"Estadio de la Cerámica","competition":"laliga","logo":"/images/teams/villarreal.webp"},
{"slug":"sevilla","name":"Sevilla FC","city":"Seville","venue":"Ramón Sánchez Pizjuán","competition":"laliga","logo":"/images/teams/sevilla.webp"},
{"slug":"leipzig","name":"RB Leipzig","city":"Leipzig","venue":"Red Bull Arena","competition":"bundesliga","logo":"/images/teams/leipzig.webp"},
{"slug":"frankfurt","name":"Eintracht Frankfurt","city":"Frankfurt","venue":"Deutsche Bank Park","competition":"bundesliga","logo":"/images/teams/frankfurt.webp"},
{"slug":"stuttgart","name":"VfB Stuttgart","city":"Stuttgart","venue":"MHPArena","competition":"bundesliga","logo":"/images/teams/stuttgart.webp"},
{"slug":"freiburg","name":"SC Freiburg","city":"Freiburg","venue":"Europa-Park Stadion","competition":"bundesliga","logo":"/images/teams/freiburg.webp"},
{"slug":"mainz","name":"Mainz 05","city":"Mainz","venue":"MEWA Arena","competition":"bundesliga","logo":"/images/teams/mainz.webp"},
{"slug":"atalanta","name":"Atalanta","city":"Bergamo","venue":"Bergamo Stadium","competition":"serie-a","logo":"/images/teams/atalanta.webp"},
{"slug":"lazio","name":"Lazio","city":"Rome","venue":"Stadio Olimpico","competition":"serie-a","logo":"/images/teams/lazio.webp"},
{"slug":"bologna","name":"Bologna","city":"Bologna","venue":"Stadio Renato Dall’Ara","competition":"serie-a","logo":"/images/teams/bologna.webp"},
{"slug":"lyon","name":"Olympique Lyonnais","city":"Lyon","venue":"Groupama Stadium","competition":"ligue-1","logo":"/images/teams/lyon.webp"},
{"slug":"lens","name":"RC Lens","city":"Lens","venue":"Stade Bollaert-Delelis","competition":"ligue-1","logo":"/images/teams/lens.webp"},
{"slug":"lille","name":"LOSC Lille","city":"Lille","venue":"Stade Pierre-Mauroy","competition":"ligue-1","logo":"/images/teams/lille.webp"},
{"slug":"porto","name":"FC Porto","city":"Porto","venue":"Estádio do Dragão","competition":"europa-league","logo":"/images/teams/porto.webp"},
{"slug":"feyenoord","name":"Feyenoord","city":"Rotterdam","venue":"De Kuip","competition":"europa-league","logo":"/images/teams/feyenoord.webp"},
{"slug":"benfica","name":"Benfica","city":"Lisbon","venue":"Estádio da Luz","competition":"europa-league","logo":"/images/teams/benfica.webp"},
{"slug":"psv","name":"PSV Eindhoven","city":"Eindhoven","venue":"Philips Stadion","competition":"europa-league","logo":"/images/teams/psv.webp"},
];

export const venues: Venue[] = [
  { slug: "emirates-stadium", name: "Emirates Stadium", city: "London", country: "United Kingdom", capacity: "60,704", image: "/images/matches/stadium-1.jpg", competition: "premier-league" },
  { slug: "anfield", name: "Anfield", city: "Liverpool", country: "United Kingdom", capacity: "61,276", image: "/images/matches/stadium-2.jpg", competition: "premier-league" },
  { slug: "old-trafford", name: "Old Trafford", city: "Manchester", country: "United Kingdom", capacity: "74,310", image: "/images/matches/stadium-3.jpg", competition: "premier-league" },
  { slug: "tottenham-hotspur-stadium", name: "Tottenham Hotspur Stadium", city: "London", country: "United Kingdom", capacity: "62,850", image: "/images/matches/stadium-4.jpg", competition: "premier-league" },
  { slug: "stamford-bridge", name: "Stamford Bridge", city: "London", country: "United Kingdom", capacity: "40,343", image: "/images/matches/stadium-5.jpg", competition: "premier-league" },
  { slug: "etihad-stadium", name: "Etihad Stadium", city: "Manchester", country: "United Kingdom", capacity: "53,400", image: "/images/matches/stadium-6.jpg", competition: "premier-league" },
  { slug: "st-james-park", name: "St James' Park", city: "Newcastle", country: "United Kingdom", capacity: "52,305", image: "/images/hero/football.jpg", competition: "premier-league" },
  { slug: "santiago-bernabeu", name: "Santiago Bernabéu", city: "Madrid", country: "Spain", capacity: "78,297", image: "/images/hero/stadium-wide.jpg", competition: "laliga" },
];

export const artists: Artist[] = [
  { slug: "oasis", name: "Oasis", category: "music", line: "Stadium tour", image: "/images/artists/oasis.webp", shows: 18 },
  { slug: "metallica", name: "Metallica", category: "music", line: "World tour", image: "/images/artists/metallica.webp", shows: 24 },
  { slug: "bts", name: "BTS", category: "music", line: "World tour", image: "/images/artists/bts.webp", shows: 12 },
  { slug: "olivia-rodrigo", name: "Olivia Rodrigo", category: "music", line: "Arena tour", image: "/images/artists/olivia-rodrigo.webp", shows: 32 },
  { slug: "harry-styles", name: "Harry Styles", category: "music", line: "Stadium tour", image: "/images/artists/harry-styles.webp", shows: 20 },
  { slug: "celine-dion", name: "Celine Dion", category: "music", line: "Live in concert", image: "/images/artists/celine-dion.webp", shows: 14 },
  { slug: "andrea-bocelli", name: "Andrea Bocelli", category: "theatre", line: "Live performances", image: "/images/artists/andrea-bocelli.webp", shows: 16 },
  { slug: "hans-zimmer", name: "Hans Zimmer", category: "theatre", line: "Live in concert", image: "/images/artists/hans-zimmer.jpg", shows: 22 },
];

export const events: CatalogEvent[] = [
  {
    slug: "tottenham-vs-arsenal",
    title: "Tottenham Hotspur vs Arsenal",
    competition: "premier-league",
    home: "tottenham",
    away: "arsenal",
    date: "2026-12-06",
    time: "16:30",
    venue: "Tottenham Hotspur Stadium",
    city: "London",
    image: "/images/matches/stadium-4.jpg",
    listings: 8420,
    marketplaces: 11,
    lowestAsk: 185,
    medianAsk: 312,
    currency: "GBP",
    trending: true,
  },
  {
    slug: "chelsea-vs-liverpool",
    title: "Chelsea vs Liverpool",
    competition: "premier-league",
    home: "chelsea",
    away: "liverpool",
    date: "2026-12-13",
    time: "16:30",
    venue: "Stamford Bridge",
    city: "London",
    image: "/images/matches/stadium-5.jpg",
    listings: 6910,
    marketplaces: 12,
    lowestAsk: 210,
    medianAsk: 355,
    currency: "GBP",
    trending: true,
  },
  {
    slug: "manchester-city-vs-arsenal",
    title: "Manchester City vs Arsenal",
    competition: "premier-league",
    home: "manchester-city",
    away: "arsenal",
    date: "2026-12-20",
    time: "12:30",
    venue: "Etihad Stadium",
    city: "Manchester",
    image: "/images/matches/stadium-6.jpg",
    listings: 7340,
    marketplaces: 11,
    lowestAsk: 168,
    medianAsk: 289,
    currency: "GBP",
    trending: true,
  },
  {
    slug: "liverpool-vs-manchester-united",
    title: "Liverpool vs Manchester United",
    competition: "premier-league",
    home: "liverpool",
    away: "manchester-united",
    date: "2027-01-17",
    time: "16:30",
    venue: "Anfield",
    city: "Liverpool",
    image: "/images/matches/stadium-2.jpg",
    listings: 11240,
    marketplaces: 13,
    lowestAsk: 295,
    medianAsk: 480,
    currency: "GBP",
    trending: true,
  },
  {
    slug: "arsenal-vs-chelsea",
    title: "Arsenal vs Chelsea",
    competition: "premier-league",
    home: "arsenal",
    away: "chelsea",
    date: "2027-02-07",
    time: "17:30",
    venue: "Emirates Stadium",
    city: "London",
    image: "/images/matches/stadium-1.jpg",
    listings: 9050,
    marketplaces: 12,
    lowestAsk: 220,
    medianAsk: 370,
    currency: "GBP",
    trending: true,
  },
  {
    slug: "newcastle-vs-manchester-united",
    title: "Newcastle United vs Manchester United",
    competition: "premier-league",
    home: "newcastle",
    away: "manchester-united",
    date: "2026-12-02",
    time: "20:00",
    venue: "St James' Park",
    city: "Newcastle",
    image: "/images/hero/football.jpg",
    listings: 5180,
    marketplaces: 10,
    lowestAsk: 142,
    medianAsk: 248,
    currency: "GBP",
    trending: true,
  },
  {
    slug: "real-madrid-vs-barcelona",
    title: "Real Madrid vs FC Barcelona",
    competition: "laliga",
    home: "real-madrid",
    away: "barcelona",
    date: "2026-12-21",
    time: "21:00",
    venue: "Santiago Bernabéu",
    city: "Madrid",
    image: "/images/hero/stadium-wide.jpg",
    listings: 15420,
    marketplaces: 12,
    lowestAsk: 410,
    medianAsk: 690,
    currency: "EUR",
    trending: true,
  },
  {
    slug: "inter-vs-ac-milan",
    title: "Inter Milan vs AC Milan",
    competition: "serie-a",
    home: "inter",
    away: "ac-milan",
    date: "2027-01-11",
    time: "20:45",
    venue: "San Siro",
    city: "Milan",
    image: "/images/matches/stadium-3.jpg",
    listings: 9870,
    marketplaces: 11,
    lowestAsk: 175,
    medianAsk: 305,
    currency: "EUR",
    trending: true,
  },
  {
    slug: "bayern-vs-dortmund",
    title: "Bayern Munich vs Borussia Dortmund",
    competition: "bundesliga",
    home: "bayern",
    away: "dortmund",
    date: "2027-02-28",
    time: "18:30",
    venue: "Allianz Arena",
    city: "Munich",
    image: "/images/coverage/fans.jpg",
    listings: 8640,
    marketplaces: 10,
    lowestAsk: 160,
    medianAsk: 275,
    currency: "EUR",
    trending: true,
  },
  {
    slug: "arsenal-vs-real-madrid",
    title: "Arsenal vs Real Madrid",
    competition: "champions-league",
    home: "arsenal",
    away: "real-madrid",
    date: "2027-03-10",
    time: "20:00",
    venue: "Emirates Stadium",
    city: "London",
    image: "/images/coverage/champions-league.jpg",
    listings: 12890,
    marketplaces: 13,
    lowestAsk: 340,
    medianAsk: 560,
    currency: "GBP",
    trending: true,
  },
  {
    slug: "psg-vs-bayern",
    title: "Paris Saint-Germain vs Bayern Munich",
    competition: "champions-league",
    home: "psg",
    away: "bayern",
    date: "2027-03-17",
    time: "21:00",
    venue: "Parc des Princes",
    city: "Paris",
    image: "/images/hero/crowd-tiers.jpg",
    listings: 10220,
    marketplaces: 12,
    lowestAsk: 280,
    medianAsk: 455,
    currency: "EUR",
    trending: true,
  },
  {
    slug: "oasis-london",
    title: "Oasis — London",
    competition: "oasis",
    artist: "oasis",
    date: "2027-07-25",
    time: "19:30",
    venue: "Wembley Stadium",
    city: "London",
    image: "/images/artists/oasis.webp",
    listings: 22100,
    marketplaces: 9,
    lowestAsk: 195,
    medianAsk: 420,
    currency: "GBP",
    trending: true,
  },
];

/** Illustrative section-level market for event pages. */
export const eventSections = [
  { name: "Lower Tier · Centre", listings: 420, lowest: 312, median: 390, share: 18 },
  { name: "Lower Tier · Corner", listings: 680, lowest: 245, median: 310, share: 22 },
  { name: "Upper Tier · Centre", listings: 910, lowest: 198, median: 255, share: 26 },
  { name: "Upper Tier · Side", listings: 1240, lowest: 165, median: 220, share: 34 },
];

export const eventSources = [
  { name: "Viagogo", listings: 1820, lowest: 185, share: 22 },
  { name: "StubHub", listings: 1540, lowest: 198, share: 18 },
  { name: "Ticombo", listings: 980, lowest: 192, share: 12 },
  { name: "Vivid Seats", listings: 870, lowest: 210, share: 10 },
  { name: "LiveFootballTickets", listings: 720, lowest: 205, share: 9 },
  { name: "Gigsberg", listings: 640, lowest: 188, share: 8 },
  { name: "Others", listings: 1850, lowest: 185, share: 21 },
];

export function competitionBySlug(slug: string) {
  return competitions.find((c) => c.slug === slug);
}

export function teamBySlug(slug: string) {
  return teams.find((t) => t.slug === slug);
}

export function eventBySlug(slug: string) {
  return events.find((e) => e.slug === slug);
}

export function venueBySlug(slug: string) {
  return venues.find((v) => v.slug === slug);
}

export function artistBySlug(slug: string) {
  return artists.find((a) => a.slug === slug);
}

export function teamsForCompetition(slug: string) {
  return teams.filter((t) => t.competition === slug);
}

export function eventsForCompetition(slug: string) {
  return events.filter((e) => e.competition === slug);
}

export function eventsForTeam(slug: string) {
  return events.filter((e) => e.home === slug || e.away === slug);
}

export function venuesForCompetition(slug: string) {
  return venues.filter((v) => v.competition === slug);
}

export function formatMoney(amount: number, currency: CatalogEvent["currency"] = "GBP") {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${iso}T12:00:00Z`));
}

export function formatShortDate(iso: string) {
  const d = new Date(`${iso}T12:00:00Z`);
  return {
    month: new Intl.DateTimeFormat("en-GB", { month: "short" }).format(d),
    day: String(d.getUTCDate()),
    weekday: new Intl.DateTimeFormat("en-GB", { weekday: "short" }).format(d),
  };
}


