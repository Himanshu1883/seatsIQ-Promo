export const links = {
  app: "https://seatsiq.seatsbrokers.com",
  login: "https://seatsiq.seatsbrokers.com/login",
  seatsbrokers: "https://seatsbrokers.com/",
  seatsconnect: "https://seatsconnect.com/",
  salesEmail: "sales@seatsbrokers.com",
  partnersEmail: "partners@seatsbrokers.com",
};

export const site = {
  name: "SeatsIQ",
  title: "SeatsIQ — Ticket-Market Intelligence for Brokers",
  description:
    "SeatsIQ tracks live resale inventory across 13 ticket marketplaces and maps it to the venue, so brokers see price, supply and opportunity before they buy, list or price.",
  tagline:
    "Ticket-market intelligence for professional brokers. Part of the SeatsBrokers ecosystem.",
  offices: ["London", "New York", "Dubai", "India"],
};

export const mainNav = [
  { label: "Platform", href: "#platform" },
  { label: "Coverage", href: "#coverage" },
  { label: "How it works", href: "#how-it-works" },
  { label: "For brokers", href: "#for-brokers" },
  { label: "Ecosystem", href: "#ecosystem" },
];

export const heroSlides = [
  { image: "/images/hero/stadium-wide.jpg", alt: "Floodlit football stadium at dusk with a full crowd" },
  { image: "/images/hero/crowd-tiers.jpg", alt: "Packed tiers of stadium seating seen from the upper stand" },
  { image: "/images/hero/football.jpg", alt: "Full stadium stands under evening floodlights" },
];

export const heroCompact = {
  image: "/images/hero/crowd-tiers.jpg",
  alt: "Packed tiers of stadium seating seen from the upper stand",
  eyebrow: "SeatsIntel™ by SeatsBrokers",
  lead: "Know the market",
  accent: "before you move.",
  sub: "Live resale prices from 13 marketplaces, matched to one event.",
};

export const hero = {
  badge: "SeatsIntel™ by SeatsBrokers",
  live: "Live across 13 marketplaces",
  lead: "The whole ticket market.",
  accent: "One search away.",
  sub: "Live resale prices and supply from every major marketplace, matched to one event and read section by section — built for professional ticket brokers.",
  searchPlaceholder: "Search a team, artist or event",
  categories: ["All events", "Football", "Motorsport", "Tennis", "Rugby", "Music", "Theatre"],
  popularLabel: "Popular",
  popular: ["Premier League", "Champions League", "Formula 1", "Wimbledon", "Oasis"],
  stats: [
    { value: 470, suffix: "K+", label: "Listings tracked" },
    { value: 2270, suffix: "+", label: "Events matched" },
    { value: 13, suffix: "", label: "Marketplaces" },
    { value: 23, suffix: "", label: "Competitions & tours" },
  ],
};

export const problem = {
  eyebrow: "Why SeatsIQ",
  lead: "Your market lives",
  accent: "on a dozen tabs.",
  points: [
    {
      title: "Scattered prices",
      body: "The same fixture is priced differently on every marketplace, and no single tab shows you the spread.",
    },
    {
      title: "Hidden supply",
      body: "The same seats are listed many times over, so real availability is hard to read.",
    },
    {
      title: "No map, no context",
      body: "A price means little until you see the section, the block and the stadium it belongs to.",
    },
  ],
  closing: "SeatsIQ puts it on one record.",
};

export type PlatformKey = "compare" | "maps" | "events" | "signals";

export const platform = {
  eyebrow: "The platform",
  lead: "Four views.",
  accent: "One trading desk.",
  intro:
    "Everything a broker needs to read a ticket market — built on the same data, joined to the same event, drawn on the same map.",
  features: [
    {
      key: "compare" as PlatformKey,
      tag: "Compare",
      title: "Cross-marketplace comparison",
      body: "Compare one event across every tracked marketplace — lowest, median and spread, section by section.",
    },
    {
      key: "maps" as PlatformKey,
      tag: "Maps",
      title: "Venue-map analytics",
      body: "Price and supply painted onto official SeatsBrokers seat maps. See which blocks are tight and which are flooded.",
    },
    {
      key: "events" as PlatformKey,
      tag: "Events",
      title: "Canonical event record",
      body: "One event, one ID, every source joined. No duplicate fixtures, no guesswork.",
    },
    {
      key: "signals" as PlatformKey,
      tag: "Signals",
      title: "Market stats",
      body: "Listing counts, price bands, source share and movement — ready for pricing decisions.",
    },
  ],
};

export type CoverageCategory =
  | "football"
  | "motorsport"
  | "tennis"
  | "rugby"
  | "music"
  | "theatre";

export type CoverageItem = {
  name: string;
  category: CoverageCategory;
  line: string;
  image?: string;
  tone?: string;
  soon?: boolean;
};

export const coverageFilters: { id: "all" | CoverageCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "football", label: "Football" },
  { id: "motorsport", label: "Motorsport" },
  { id: "tennis", label: "Tennis" },
  { id: "rugby", label: "Rugby" },
  { id: "music", label: "Music" },
  { id: "theatre", label: "Theatre" },
];

export const coverageCategoryLabel: Record<CoverageCategory, string> = {
  football: "Football",
  motorsport: "Motorsport",
  tennis: "Tennis",
  rugby: "Rugby",
  music: "Music",
  theatre: "Theatre & live",
};

export const coverage = {
  eyebrow: "Explore the coverage",
  lead: "Sport, music and theatre.",
  accent: "Tracked across the market.",
  intro:
    "Live competitions and tours, matched across marketplaces. New events are added as their markets open.",
  items: [
    { name: "Premier League", category: "football", line: "Every fixture, every tracked source", image: "/images/coverage/premier-league.jpg" },
    { name: "UEFA Champions League", category: "football", line: "Group stage to the final", image: "/images/coverage/champions-league.jpg" },
    { name: "La Liga", category: "football", line: "Spain’s top flight", image: "/images/hero/stadium-wide.jpg" },
    { name: "Serie A", category: "football", line: "Italy’s top flight", image: "/images/hero/football.jpg" },
    { name: "Bundesliga", category: "football", line: "Germany’s top flight", image: "/images/coverage/fans.jpg" },
    { name: "Ligue 1", category: "football", line: "France’s top flight", tone: "from-[#0b1f3a] to-[#1e4f8f]" },
    { name: "UEFA Europa League", category: "football", line: "European club football", tone: "from-[#2a1a05] to-[#b45309]" },
    { name: "Formula 1", category: "motorsport", line: "Grandstands across the calendar", image: "/images/coverage/formula-1.jpg" },
    { name: "Wimbledon", category: "tennis", line: "The Championships", tone: "from-[#14532d] to-[#4d7c0f]" },
    { name: "US Open", category: "tennis", line: "Flushing Meadows", tone: "from-[#1e3a8a] to-[#1d4ed8]" },
    { name: "Six Nations", category: "rugby", line: "International rugby", image: "/images/coverage/rugby.png" },
    { name: "Nations Championship", category: "rugby", line: "The new international series", tone: "from-[#14532d] to-[#15803d]" },
    { name: "Rugby World Cup", category: "rugby", line: "The global tournament", tone: "from-[#1a1512] to-[#3d332b]" },
    { name: "Oasis", category: "music", line: "Stadium tour", tone: "from-[#2e1065] to-[#6d28d9]" },
    { name: "Metallica", category: "music", line: "World tour", image: "/images/coverage/metallica.webp" },
    { name: "Celine Dion", category: "music", line: "Live in concert", tone: "from-[#831843] to-[#db2777]" },
    { name: "BTS", category: "music", line: "World tour", image: "/images/coverage/bts.webp" },
    { name: "Olivia Rodrigo", category: "music", line: "Arena tour", image: "/images/coverage/olivia-rodrigo.webp" },
    { name: "Harry Styles", category: "music", line: "Stadium tour", image: "/images/coverage/harry-styles.webp" },
    { name: "Bruno Mars", category: "music", line: "Live in concert", tone: "from-[#7c2d12] to-[#ea580c]" },
    { name: "Andrea Bocelli", category: "theatre", line: "Live performances", image: "/images/coverage/andrea-bocelli.webp" },
    { name: "Hans Zimmer", category: "theatre", line: "Live in concert", image: "/images/coverage/hans-zimmer.jpg" },
    { name: "Jo Koy", category: "theatre", line: "Stand-up tour", image: "/images/coverage/jo-koy.webp" },
    { name: "Conference League", category: "football", line: "Coming soon", soon: true },
  ] as CoverageItem[],
  comingSoon: ["Basketball", "Cricket", "American Football", "Festivals"],
  marketplacesTitle: "Marketplaces tracked",
  marketplaces: [
    "Viagogo",
    "StubHub",
    "Vivid Seats",
    "Ticombo",
    "Gigsberg",
    "LiveFootballTickets",
    "7Tickets",
    "Ticketpad",
    "SportsEvents365",
    "HelloTickets",
    "Seatsnet",
    "ZenSeats",
    "FootballTicketNet",
  ],
  marketplacesNote: "Tracked from publicly listed inventory. Trademarks belong to their owners.",
};

export const howItWorks = {
  eyebrow: "How it works",
  lead: "From listing",
  accent: "to decision.",
  intro: "Four steps run continuously behind every event, so the view you open is already collected, cleaned and compared.",
  steps: [
    { title: "Capture", meta: "13 marketplaces", body: "Listings are collected continuously from every tracked marketplace." },
    { title: "Match", meta: "2,270+ events matched", body: "Every listing joins one canonical event, and every section maps to the official venue." },
    { title: "Compare", meta: "Section by section", body: "Price, supply and source share sit side by side, section by section." },
    { title: "Act", meta: "Synced to SeatsBrokers", body: "Source, list and price with the whole market in view — then sync it onward through SeatsBrokers." },
  ],
};

export const forBrokers = {
  eyebrow: "Built for the desk",
  lead: "Built for the trading desk.",
  accent: "Not the fan.",
  useCases: [
    { title: "Spot under-priced sections", body: "See where a block is cheap against the rest of the market before you source." },
    { title: "Price against the real market", body: "Set your ask from live lowest and median prices, not a guess." },
    { title: "Watch supply move", body: "Follow listings tighten as onsale windows and event day approach." },
    { title: "Check every channel in seconds", body: "One event, every tracked marketplace, one screen." },
  ],
  compare: {
    title: "Consumer comparison sites vs SeatsIQ",
    columns: ["Consumer sites", "SeatsIQ"],
    rows: [
      { label: "Built for", consumer: "One fan, one cheapest ticket", seatsiq: "Professional sellers and desks" },
      { label: "Section-level supply", consumer: false, seatsiq: true },
      { label: "Source share by marketplace", consumer: false, seatsiq: true },
      { label: "Official venue-map analytics", consumer: false, seatsiq: true },
      { label: "Canonical event matching", consumer: false, seatsiq: true },
    ],
  },
};

export const ecosystem = {
  eyebrow: "One ecosystem",
  lead: "The intelligence layer",
  accent: "of SeatsBrokers.",
  intro:
    "SeatsBrokers runs the professional ticket workflow from opportunity to settlement. SeatsIQ powers the first stage — so every decision after it starts from the market.",
  stages: [
    { step: "01", stage: "Discover", product: "SeatsIntel™", body: "Events, inventory and market pricing on one record.", highlight: true },
    { step: "02", stage: "Source", product: "SeatsSource™", body: "On-demand sourcing through a global B2B network." },
    { step: "03", stage: "Price", product: "SeatsPulse™", body: "AI pricing recommendations you approve." },
    { step: "04", stage: "Connect", product: "SeatsLink™", body: "POS, inventory and ERP in one connection layer." },
    { step: "05", stage: "Distribute", product: "SeatsMarket™", body: "List once across connected channels." },
    { step: "06", stage: "Sell", product: "SeatsDeal™", body: "From enquiry to quotation to order." },
    { step: "07", stage: "Settle", product: "SeatsPay™", body: "Payments and settlement in the workflow." },
  ],
};

export const api = {
  eyebrow: "Data API",
  lead: "Your market data.",
  accent: "In your stack.",
  body: "The same events, inventory, comparison and venue-map data — delivered by API, with your own keys, scopes and usage dashboard.",
  points: ["Bearer API keys with scopes", "Events, inventory, stats and maps", "Usage and limits in your dashboard"],
  samples: {
    cURL: `curl https://api.seatsiq.com/v1/events/evt_epl_ars_che/inventory \\
  -H "Authorization: Bearer sk_live_••••4f2a"`,
    Python: `import requests

r = requests.get(
    "https://api.seatsiq.com/v1/events/evt_epl_ars_che/inventory",
    headers={"Authorization": "Bearer sk_live_••••4f2a"},
)
print(r.json()["sections"][0])`,
    JavaScript: `const res = await fetch(
  "https://api.seatsiq.com/v1/events/evt_epl_ars_che/inventory",
  { headers: { Authorization: "Bearer sk_live_••••4f2a" } }
);
const { sections } = await res.json();`,
  },
  response: `{
  "event": "evt_epl_ars_che",
  "section": "Lower 112",
  "currency": "GBP",
  "sources": [
    { "source": "marketplace_a", "lowest": 186, "median": 224, "listings": 41 },
    { "source": "marketplace_b", "lowest": 172, "median": 231, "listings": 27 }
  ]
}`,
};

export const faq = {
  eyebrow: "A few useful answers",
  title: "Know what you’re getting.",
  items: [
    {
      q: "What is SeatsIQ?",
      a: "SeatsIQ is a ticket-market intelligence platform. It captures resale listings from leading marketplaces, matches them to one canonical event record and maps them onto official venue seat maps, so you can read price and supply section by section.",
    },
    {
      q: "Who is it for?",
      a: "Professional ticket brokers and trading desks first, then B2B ticket partners and marketers. It is built for people who buy, list and price tickets for a living — not for fans looking for a single seat.",
    },
    {
      q: "Which events and marketplaces are covered?",
      a: "Today SeatsIQ covers 23 competitions and tours across football, Formula 1, tennis, rugby, music and theatre, tracked across 13 resale marketplaces. Coverage expands as new markets open.",
    },
    {
      q: "How fresh is the data?",
      a: "Listings are captured continuously by scheduled collection runs, and each view shows when its data was last updated. Refresh frequency depends on the event and how close it is to onsale or event day.",
    },
    {
      q: "How does SeatsIQ relate to SeatsBrokers and SeatsIntel™?",
      a: "SeatsIQ is the data platform behind SeatsIntel™, the Discover stage of the SeatsBrokers ecosystem. The market view you get in SeatsIQ feeds sourcing, pricing and distribution across SeatsBrokers.",
    },
    {
      q: "How do I get access?",
      a: "Request access with the form below and our team will reply by email. Existing users can log in directly. API access is coming soon — join the waitlist from the same form.",
    },
  ],
};

export const access = {
  eyebrow: "Talk to the team",
  lead: "See your market",
  accent: "clearly.",
  body: "Tell us about your desk and what you trade. We’ll set you up with access and walk you through the market views that matter to you.",
  roles: ["Broker", "B2B partner", "Investor", "Other"],
  interests: ["Platform access", "Data API", "Partnership"],
  note: "We reply by email. No commitment.",
};

export const footer = {
  columns: [
    {
      title: "Platform",
      links: [
        { label: "Compare", href: "#platform" },
        { label: "Maps", href: "#platform" },
        { label: "Events", href: "#platform" },
        { label: "Signals", href: "#platform" },
        { label: "Data API", href: "#api" },
      ],
    },
    {
      title: "Coverage",
      links: [
        { label: "Football", href: "#coverage" },
        { label: "Motorsport", href: "#coverage" },
        { label: "Tennis", href: "#coverage" },
        { label: "Rugby", href: "#coverage" },
        { label: "Music & theatre", href: "#coverage" },
      ],
    },
    {
      title: "Ecosystem",
      links: [
        { label: "SeatsBrokers", href: links.seatsbrokers },
        { label: "SeatsConnect", href: links.seatsconnect },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Contact", href: "#access" },
        { label: "Log in", href: links.login },
      ],
    },
  ],
  legal: [
    { label: "Terms", href: "#" },
    { label: "Privacy", href: "#" },
    { label: "Cookies", href: "#" },
  ],
};
