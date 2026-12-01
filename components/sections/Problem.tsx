import { Box, Layers, MapPin } from "lucide-react";
import { problem } from "@/content/landing";
import { Container, Eyebrow, TwoToneHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";

const ICONS = [Layers, Box, MapPin];

export function Problem() {
  return (
    <section aria-label="Why SeatsIQ" className="bg-cream py-24 lg:py-32">
      <Container>
        <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow>{problem.eyebrow}</Eyebrow>
            <TwoToneHeading lead={problem.lead} accent={problem.accent} className="mt-5" />
          </div>
          <p className="inline-flex items-center gap-3 self-start text-[16px] font-semibold text-ink lg:self-end">
            <span aria-hidden className="h-px w-8 bg-ink/20" />
            {problem.closing}
          </p>
        </Reveal>

        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {problem.points.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <li key={p.title}>
                <Reveal delay={i * 0.08} className="h-full">
                  <div className="group flex h-full flex-col rounded-[24px] border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ink/20 lg:p-8">
                    <div className="flex items-start justify-between">
                      <span className="text-[56px] font-bold leading-none tracking-[-0.05em] text-ink/10 tabular [font-stretch:115%]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-paper text-ink/70 ring-1 ring-line">
                        <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                      </span>
                    </div>
                    <h3 className="mt-8 text-[22px] font-bold tracking-[-0.025em]">{p.title}</h3>
                    <p className="mt-2.5 text-[15.5px] leading-relaxed text-muted">{p.body}</p>
                    <div aria-hidden className="mt-auto pt-7">
                      <span className="block h-px w-8 bg-ink/15 transition-all duration-300 group-hover:w-12 group-hover:bg-ink/30" />
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
