import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import {
  type Artist,
  type CatalogEvent,
  type Competition,
  type Team,
  type Venue,
  events,
  formatMoney,
  formatShortDate,
} from "@/content/catalog";
import { cn } from "@/components/ui/primitives";

export function CompetitionCard({ item }: { item: Competition }) {
  return (
    <Link
      href={`/explore/${item.slug}`}
      className="group relative flex h-[220px] w-[220px] shrink-0 flex-col justify-end overflow-hidden rounded-[22px] bg-ink sm:h-[260px] sm:w-[260px]"
    >
      <Image src={item.image} alt="" fill sizes="260px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
      {item.logo ? (
        <span className="absolute left-4 top-4 inline-flex size-12 items-center justify-center rounded-2xl bg-white/95 p-2 shadow-sm">
          <Image src={item.logo} alt="" width={40} height={40} className="h-8 w-8 object-contain" />
        </span>
      ) : null}
      <div className="relative p-5 text-white">
        <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/65">{item.short}</p>
        <h3 className="mt-1 text-[20px] font-bold tracking-tight">{item.name}</h3>
        <p className="mt-1 text-[13px] text-white/70">{item.eventsTracked}+ events · {item.marketplaces} markets</p>
      </div>
    </Link>
  );
}

export function EventCard({ item }: { item: CatalogEvent }) {
  const d = formatShortDate(item.date);
  return (
    <Link
      href={`/event/${item.slug}`}
      className="group relative flex h-[300px] w-[260px] shrink-0 flex-col overflow-hidden rounded-[22px] border border-line bg-ink sm:w-[300px]"
    >
      <Image src={item.image} alt="" fill sizes="300px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
      <div className="relative m-4 inline-flex w-fit flex-col items-center rounded-2xl bg-white px-3 py-2 text-ink">
        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">{d.month}</span>
        <span className="text-[22px] font-bold leading-none tabular">{d.day}</span>
      </div>
      <div className="relative mt-auto p-5 text-white">
        <p className="text-[12px] font-semibold text-iq">{item.city}</p>
        <h3 className="mt-1 text-[18px] font-bold leading-snug tracking-tight">{item.title}</h3>
        <div className="mt-3 flex items-center justify-between gap-3 text-[13px]">
          <span className="text-white/70">{item.listings.toLocaleString("en-GB")} listings</span>
          <span className="font-bold">
            from {formatMoney(item.lowestAsk, item.currency)}
          </span>
        </div>
      </div>
    </Link>
  );
}

export function TeamCard({ item }: { item: Team }) {
  return (
    <Link
      href={`/team/${item.slug}`}
      className="group flex w-[160px] shrink-0 flex-col items-center gap-3 rounded-[22px] border border-line bg-white p-5 text-center transition-colors hover:border-ink/25 sm:w-[180px]"
    >
      <span className="inline-flex size-16 items-center justify-center rounded-2xl bg-paper ring-1 ring-line">
        <Image src={item.logo} alt="" width={56} height={56} className="h-12 w-12 object-contain" />
      </span>
      <div>
        <h3 className="text-[15px] font-bold tracking-tight">{item.name}</h3>
        <p className="mt-1 text-[12px] text-muted">{item.city}</p>
      </div>
      <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-ink/50 transition-colors group-hover:text-ink">
        View market <ArrowUpRight className="size-3.5" />
      </span>
    </Link>
  );
}

export function ArtistCard({ item }: { item: Artist }) {
  const show = events.find((e) => e.artist === item.slug);
  return (
    <Link
      href={show ? `/event/${show.slug}` : "/explore"}
      className="group relative flex h-[280px] w-[200px] shrink-0 flex-col justify-end overflow-hidden rounded-[22px] bg-ink sm:w-[220px]"
    >
      <Image src={item.image} alt="" fill sizes="220px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      <div className="relative p-5 text-white">
        <h3 className="text-[20px] font-bold tracking-tight">{item.name}</h3>
        <p className="mt-1 text-[13px] text-white/70">{item.line} · {item.shows} shows</p>
      </div>
    </Link>
  );
}

export function VenueCard({ item }: { item: Venue }) {
  return (
    <Link
      href={`/explore/${item.competition}`}
      className="group relative flex h-[240px] w-[240px] shrink-0 flex-col justify-end overflow-hidden rounded-[22px] bg-ink sm:w-[280px]"
    >
      <Image src={item.image} alt="" fill sizes="280px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      <div className="relative p-5 text-white">
        <p className="text-[12px] font-semibold text-white/65">{item.city}</p>
        <h3 className="mt-1 text-[18px] font-bold tracking-tight">{item.name}</h3>
        <p className="mt-1 text-[13px] text-white/70">Capacity {item.capacity}</p>
      </div>
    </Link>
  );
}

export function FixtureRow({ item }: { item: CatalogEvent }) {
  const d = formatShortDate(item.date);
  return (
    <Link
      href={`/event/${item.slug}`}
      className="group grid grid-cols-[72px_1fr_auto] items-center gap-4 border-b border-line py-5 transition-colors last:border-0 hover:bg-paper/70 sm:grid-cols-[88px_1fr_auto_auto] sm:gap-6"
    >
      <div className="flex flex-col items-center rounded-2xl bg-paper px-3 py-2.5 ring-1 ring-line">
        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">{d.month}</span>
        <span className="text-[22px] font-bold leading-none tabular">{d.day}</span>
        <span className="mt-1 text-[11px] font-semibold text-muted">{d.weekday}</span>
      </div>
      <div className="min-w-0">
        <h3 className="truncate text-[17px] font-bold tracking-tight group-hover:underline">{item.title}</h3>
        <p className="mt-1 truncate text-[13px] text-muted">
          {item.time} · {item.venue} · {item.city}
        </p>
      </div>
      <div className="hidden text-right sm:block">
        <p className="text-[13px] text-muted">{item.listings.toLocaleString("en-GB")} listings</p>
        <p className="mt-0.5 text-[12px] text-muted">{item.marketplaces} markets</p>
      </div>
      <div className="text-right">
        <p className="text-[12px] font-semibold text-muted">from</p>
        <p className="text-[17px] font-bold tabular">{formatMoney(item.lowestAsk, item.currency)}</p>
      </div>
    </Link>
  );
}

export function Rail({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("no-scrollbar -mx-6 flex gap-4 overflow-x-auto px-6 pb-2 lg:-mx-12 lg:px-12", className)}>
      {children}
    </div>
  );
}
