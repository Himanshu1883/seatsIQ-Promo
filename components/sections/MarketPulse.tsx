import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { artists, competitions, events, teams, venues } from "@/content/catalog";
import {
  ArtistCard,
  CompetitionCard,
  EventCard,
  FixtureRow,
  Rail,
  TeamCard,
  VenueCard,
} from "@/components/explore/cards";
import { Container, Eyebrow, IllustrativeTag, TwoToneHeading } from "@/components/ui/primitives";

function SectionHead({
  eyebrow,
  lead,
  accent,
  href,
  linkLabel,
}: {
  eyebrow: string;
  lead: string;
  accent?: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <TwoToneHeading lead={lead} accent={accent} className="mt-4" />
      </div>
      <Link href={href} className="inline-flex items-center gap-2 text-[14px] font-bold text-ink hover:text-iq-deep">
        {linkLabel}
        <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}

export function MarketPulse() {
  const trending = events.filter((e) => e.trending).slice(0, 8);
  const topClubs = teams.slice(0, 12);
  const topMatches = events.filter((e) => !e.artist).slice(0, 8);
  const topVenues = venues.slice(0, 8);
  const topArtists = artists.slice(0, 8);
  const topComps = competitions.slice(0, 8);

  return (
    <section id="market" aria-label="Market pulse" className="bg-cream">
      <div className="border-y border-line bg-paper/60">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-4">
          <p className="text-[14px] font-semibold text-ink">
            Explore the live market — competitions, fixtures, clubs and venues SeatsIQ tracks.
          </p>
          <IllustrativeTag tone="light" />
        </Container>
      </div>

      <div className="py-20 lg:py-24">
        <Container>
          <SectionHead
            eyebrow="Top competitions"
            lead="Leagues and tours"
            accent="we read end to end."
            href="/explore"
            linkLabel="All competitions"
          />
        </Container>
        <Rail>
          {topComps.map((c) => (
            <CompetitionCard key={c.slug} item={c} />
          ))}
        </Rail>
      </div>

      <div className="bg-paper py-20 lg:py-24">
        <Container>
          <SectionHead
            eyebrow="Trending events"
            lead="Where desks"
            accent="are watching now."
            href="/explore/premier-league"
            linkLabel="Browse fixtures"
          />
        </Container>
        <Rail>
          {trending.map((e) => (
            <EventCard key={e.slug} item={e} />
          ))}
        </Rail>
      </div>

      <div className="py-20 lg:py-24">
        <Container>
          <SectionHead
            eyebrow="Top clubs"
            lead="Team markets,"
            accent="one click away."
            href="/explore/premier-league"
            linkLabel="All Premier League clubs"
          />
        </Container>
        <Rail>
          {topClubs.map((t) => (
            <TeamCard key={t.slug} item={t} />
          ))}
        </Rail>
      </div>

      <div className="bg-paper py-20 lg:py-24">
        <Container>
          <SectionHead
            eyebrow="Top artists"
            lead="Tours on"
            accent="the radar."
            href="/explore"
            linkLabel="Explore coverage"
          />
        </Container>
        <Rail>
          {topArtists.map((a) => (
            <ArtistCard key={a.slug} item={a} />
          ))}
        </Rail>
      </div>

      <div className="py-20 lg:py-24">
        <Container>
          <SectionHead
            eyebrow="Top matches"
            lead="Upcoming fixtures"
            accent="with live supply."
            href="/explore/premier-league"
            linkLabel="Full fixture list"
          />
          <div className="mt-2 rounded-[24px] border border-line bg-white px-5 sm:px-7">
            {topMatches.map((e) => (
              <FixtureRow key={e.slug} item={e} />
            ))}
          </div>
        </Container>
      </div>

      <div className="bg-sand py-20 lg:py-24">
        <Container>
          <SectionHead
            eyebrow="Top venues"
            lead="Stadiums with"
            accent="mapped sections."
            href="/explore/premier-league"
            linkLabel="See competition venues"
          />
        </Container>
        <Rail>
          {topVenues.map((v) => (
            <VenueCard key={v.slug} item={v} />
          ))}
        </Rail>
      </div>
    </section>
  );
}
