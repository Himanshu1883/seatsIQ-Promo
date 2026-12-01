import { ecosystem, links } from "@/content/landing";
import { ButtonLink, Container, Eyebrow, TwoToneHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";

export function Ecosystem() {
  const featured = ecosystem.stages.find((s) => s.highlight);
  const rest = ecosystem.stages.filter((s) => !s.highlight);
  return (
    <section id="ecosystem" aria-label="SeatsBrokers ecosystem" className="bg-sand py-24 lg:py-32">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow>{ecosystem.eyebrow}</Eyebrow>
            <TwoToneHeading lead={ecosystem.lead} accent={ecosystem.accent} className="mt-4" />
          </div>
          <p className="max-w-md text-[16px] leading-relaxed text-muted">{ecosystem.intro}</p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,2fr)]">
          {featured ? (
            <Reveal className="h-full">
              <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] bg-ink p-7 text-white ring-1 ring-iq/40 lg:p-9">
                <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-iq/20 blur-3xl" />
                <div className="relative flex flex-wrap items-center justify-between gap-3">
                  <p className="tabular text-[12px] font-bold uppercase tracking-[0.16em] text-iq">
                    {featured.step} · {featured.stage}
                  </p>
                  <span className="rounded-full bg-iq px-3 py-1 text-[11px] font-bold text-ink">Powered by SeatsIQ</span>
                </div>
                <p className="relative mt-8 text-[34px] font-bold leading-none tracking-[-0.04em] [font-stretch:112%] lg:text-[40px]">
                  {featured.product}
                </p>
                <p className="relative mt-4 max-w-[34ch] text-[16px] leading-relaxed text-white/70">{featured.body}</p>
                <p className="relative mt-8 border-t border-white/10 pt-5 text-[14px] leading-relaxed text-white/60 lg:mt-auto">
                  Where every SeatsBrokers workflow starts — the market read that sourcing, pricing and selling build on.
                </p>
              </div>
            </Reveal>
          ) : null}

          <ol start={featured ? 2 : 1} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((s, i) => (
              <li key={s.step}>
                <Reveal delay={(i % 3) * 0.06} className="h-full">
                  <div className="flex h-full flex-col rounded-[22px] border border-line bg-cream p-6 transition-colors hover:border-ink/25">
                    <p className="tabular text-[12px] font-bold uppercase tracking-[0.16em] text-ink/40">
                      {s.step} · {s.stage}
                    </p>
                    <p className="mt-4 text-[20px] font-bold tracking-[-0.02em]">{s.product}</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-6">
          <ButtonLink href={links.seatsbrokers} variant="teal" arrow>
            Explore SeatsBrokers
          </ButtonLink>
          <a href={links.seatsconnect} target="_blank" rel="noreferrer" className="text-[15px] font-bold text-ink underline decoration-iq decoration-2 underline-offset-4 hover:text-iq-deep">
            Visit SeatsConnect
          </a>
        </div>
      </Container>
    </section>
  );
}
