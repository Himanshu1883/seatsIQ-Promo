import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
const groups = [
  [
    "Discover",
    ["All events", "/explore"],
    ["Trending events", "/trending"],
    ["Football matches", "/matches"],
    ["Concerts", "/category/concerts"],
    ["Comedy", "/category/comedy"],
    ["All sports", "/sports"],
  ],
  [
    "Competitions",
    ["Premier League", "/explore/premier-league"],
    ["Champions League", "/explore/champions-league"],
    ["La Liga", "/explore/laliga"],
    ["Serie A", "/explore/serie-a"],
    ["Bundesliga", "/explore/bundesliga"],
    ["All competitions", "/competitions"],
  ],
  [
    "Clubs",
    ["Arsenal", "/team/arsenal"],
    ["Liverpool", "/team/liverpool"],
    ["Manchester United", "/team/manchester-united"],
    ["Real Madrid", "/team/real-madrid"],
    ["FC Barcelona", "/team/barcelona"],
    ["All football clubs", "/clubs"],
  ],
  [
    "Artists",
    ["Oasis", "/artist/oasis"],
    ["BTS", "/artist/bts"],
    ["Metallica", "/artist/metallica"],
    ["Harry Styles", "/artist/harry-styles"],
    ["Olivia Rodrigo", "/artist/olivia-rodrigo"],
    ["All artists", "/artists"],
  ],
  [
    "Destinations",
    ["London", "/city/london"],
    ["Manchester", "/city/manchester"],
    ["Paris", "/city/paris"],
    ["Madrid", "/city/madrid"],
    ["All cities", "/cities"],
    ["All venues", "/venues"],
  ],
  [
    "SeatsIQ",
    ["Compare prices", "/#compare-tickets"],
    ["Why SeatsIQ?", "/#why-seatsiq"],
    ["Plan your visit", "/#plan-your-visit"],
    ["Recently viewed", "/recent"],

    ["Help & FAQs", "/help"],
  ],
] as const;
export function Footer() {
  return (
    <footer className="siteFoot">
      <div className="wrap">
        <div className="footTop">
          <Link href="/">
            <img
              width="140"
              height="32"
              src="/brand/seatsiq-logo-dark.png"
              alt="SeatsIQ home"
            />
          </Link>
          <p>
            Compare marketplace prices for the same event and seating section.
          </p>
          <Link href="/explore">
            Search events <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="footGrid">
          {groups.map(([title, ...items]) => (
            <div key={title}>
              <h3>{title}</h3>
              {items.map(([name, url]) => (
                <Link prefetch={false} key={url} href={url}>
                  {name}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="footBase">
          <span>© {new Date().getFullYear()} SeatsIQ</span>
          <p>
            Preview only. Prices and availability are simulated. No tickets are
            sold here.
          </p>
          <a href="#top">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
