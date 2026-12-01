import { Check, Eye, Minus, Radar, Target, TrendingUp } from "lucide-react";
import { forBrokers } from "@/content/landing";
import { Container, Eyebrow, TwoToneHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";

const ICONS = [Target, TrendingUp, Radar, Eye];

function Cell({ value, strong }: { value: string | boolean; strong?: boolean }) {
  if (typeof value === "string") {
    return <span className={strong ? "font-semibold text-ink" : "text-muted"}>{value}</span>;
  }
  return value ? (
    <span className="inline-flex size-7 items-center justify-center rounded-full bg-iq text-ink" aria-label="Yes">
      <Check className="size-4" strokeWidth={3} />
    </span>
  ) : (
    <span className="inline-flex size-7 items-center justify-center rounded-full bg-ink/5 text-muted" aria-label="No">
      <Minus className="size-4" />
    </span>
  );
}

export function ForBrokers() {
  const { compare } = forBrokers;
  return (
    <section id="for-brokers" aria-label="For brokers" className="bg-cream py-24 lg:py-32">
      <Container className="grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow>{forBrokers.eyebrow}</Eyebrow>
          <TwoToneHeading lead={forBrokers.lead} accent={forBrokers.accent} className="mt-4" />
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {forBrokers.useCases.map((u, i) => {
              const Icon = ICONS[i];
              return (
                <li key={u.title} className="flex gap-5 py-6">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-iq-soft text-iq-deep">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-[18px] font-bold tracking-tight">{u.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted">{u.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <Reveal className="lg:pt-24">
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-white shadow-[var(--shadow-card)]">
            <div className="border-b border-line bg-paper px-7 py-6">
              <h3 className="h-card">{compare.title}</h3>
            </div>
            <table className="w-full text-left text-[14px] sm:text-[15px]">
              <thead>
                <tr className="border-b border-line text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                  <th scope="col" className="px-4 py-4 font-bold sm:px-7">
                    <span className="sr-only">Capability</span>
                  </th>
                  <th scope="col" className="px-4 py-4 font-bold">{compare.columns[0]}</th>
                  <th scope="col" className="bg-iq-soft/60 px-4 py-4 font-bold text-ink">{compare.columns[1]}</th>
                </tr>
              </thead>
              <tbody>
                {compare.rows.map((r) => (
                  <tr key={r.label} className="border-b border-line last:border-0">
                    <th scope="row" className="px-4 py-5 font-semibold text-ink sm:px-7">{r.label}</th>
                    <td className="px-3 py-5 sm:px-4"><Cell value={r.consumer} /></td>
                    <td className="bg-iq-soft/60 px-3 py-5 sm:px-4"><Cell value={r.seatsiq} strong /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
