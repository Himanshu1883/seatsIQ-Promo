import { ArrowRight, Check } from "lucide-react";
import { coverage, howItWorks } from "@/content/landing";
import { Container, Eyebrow, TwoToneHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";

function CaptureVisual() {
  return (
    <ul className="flex flex-col gap-1.5">
      {coverage.marketplaces.slice(0, 4).map((m, i) => (
        <li key={m} className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-1.5 text-[12px] ring-1 ring-white/5">
          <span className="font-semibold text-white/80">{m}</span>
          <span className="size-1.5 rounded-full bg-down animate-pulse-dot" style={{ animationDelay: `${i * 0.35}s` }} />
        </li>
      ))}
    </ul>
  );
}

function MatchVisual() {
  const variants = ["Arsenal v Chelsea", "ARS – CHE", "Arsenal FC vs Chelsea"];
  return (
    <div className="flex items-center gap-3">
      <ul className="flex min-w-0 flex-1 flex-col gap-2">
        {variants.map((v) => (
          <li key={v} className="truncate rounded-lg bg-white/[0.04] px-3 py-2 text-[12px] text-white/60 ring-1 ring-white/5">
            {v}
          </li>
        ))}
      </ul>
      <svg aria-hidden viewBox="0 0 24 96" className="h-24 w-6 shrink-0 text-iq/60">
        <path d="M0 16 C 14 16, 10 48, 24 48 M0 48 H24 M0 80 C 14 80, 10 48, 24 48" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <div className="shrink-0 whitespace-nowrap rounded-lg bg-iq px-3 py-2.5 text-[12px] font-bold leading-tight text-ink">
        One event
        <span className="block text-[10.5px] font-semibold text-ink/60">Official venue</span>
      </div>
    </div>
  );
}

function CompareVisual() {
  const rows = [
    { s: "Block 101", from: 18, to: 62, mid: 38 },
    { s: "Block 112", from: 30, to: 80, mid: 52 },
    { s: "Block 124", from: 42, to: 92, mid: 70 },
  ];
  return (
    <ul className="flex flex-col gap-3.5">
      {rows.map((r) => (
        <li key={r.s} className="grid grid-cols-[64px_1fr] items-center gap-3 text-[11.5px] text-white/60">
          <span className="font-semibold">{r.s}</span>
          <span className="relative h-2 rounded-full bg-white/[0.06]">
            <span
              className="absolute inset-y-0 rounded-full bg-gradient-to-r from-down via-iq to-up"
              style={{ left: `${r.from}%`, right: `${100 - r.to}%` }}
            />
            <span className="absolute -inset-y-1 w-0.5 rounded bg-white" style={{ left: `${r.mid}%` }} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function ActVisual() {
  const actions = ["Source under-priced blocks", "List at market", "Sync to SeatsBrokers"];
  return (
    <ul className="flex flex-col gap-2">
      {actions.map((a, i) => (
        <li key={a} className="flex items-center gap-2.5 rounded-lg bg-white/[0.04] px-3 py-2 text-[12px] font-semibold text-white/80 ring-1 ring-white/5">
          <span
            className={
              i < 2
                ? "inline-flex size-4 items-center justify-center rounded-full bg-down text-ink"
                : "inline-flex size-4 items-center justify-center rounded-full border border-iq/70"
            }
          >
            {i < 2 ? <Check className="size-2.5" strokeWidth={4} /> : null}
          </span>
          {a}
        </li>
      ))}
    </ul>
  );
}

const VISUALS = [CaptureVisual, MatchVisual, CompareVisual, ActVisual];

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-label="How it works" className="relative overflow-hidden bg-ink py-24 text-white lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000,transparent)]"
      />
      <Container className="relative">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow tone="dark">{howItWorks.eyebrow}</Eyebrow>
            <TwoToneHeading lead={howItWorks.lead} accent={howItWorks.accent} tone="dark" className="mt-5" />
          </div>
          <p className="max-w-md text-[17px] leading-relaxed text-white/60">{howItWorks.intro}</p>
        </div>

        <ol className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {howItWorks.steps.map((s, i) => {
            const Visual = VISUALS[i];
            const last = i === howItWorks.steps.length - 1;
            return (
              <li key={s.title} className="relative">
                <Reveal delay={i * 0.08} className="h-full">
                  <div className="flex h-full flex-col rounded-[24px] bg-ink-2 p-2 ring-1 ring-white/[0.07] transition-colors hover:ring-iq/40">
                    <div className="flex h-[176px] flex-col justify-center overflow-hidden rounded-[18px] bg-black/30 p-4 ring-1 ring-white/5" aria-hidden>
                      <Visual />
                    </div>
                    <div className="flex flex-1 flex-col p-5 pt-6">
                      <div className="flex items-center justify-between">
                        <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-iq tabular">
                          Step {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold text-white/60">
                          {s.meta}
                        </span>
                      </div>
                      <h3 className="mt-4 text-[26px] font-bold leading-none tracking-[-0.035em] [font-stretch:110%]">{s.title}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-white/60">{s.body}</p>
                    </div>
                  </div>
                </Reveal>
                {!last ? (
                  <span
                    aria-hidden
                    className="absolute -right-6 top-[96px] z-10 hidden size-8 -translate-y-1/2 items-center justify-center rounded-full bg-iq text-ink shadow-[0_0_0_6px_var(--color-ink)] lg:inline-flex"
                  >
                    <ArrowRight className="size-4" />
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
