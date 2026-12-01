import { platform } from "@/content/landing";
import { Container, Eyebrow, IllustrativeTag, TwoToneHeading, cn } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { FeatureMock } from "@/components/mocks/FeatureMocks";

const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export function Platform() {
  return (
    <section id="platform" aria-label="Platform" className="bg-paper py-24 lg:py-32">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow>{platform.eyebrow}</Eyebrow>
            <TwoToneHeading lead={platform.lead} accent={platform.accent} className="mt-5" />
          </div>
          <p className="max-w-md text-[17px] leading-relaxed text-muted">{platform.intro}</p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {platform.features.map((f, i) => (
            <Reveal key={f.key} delay={(i % 2) * 0.08} className={cn("h-full", SPANS[i])}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-ink text-white ring-1 ring-white/5">
                <div className="flex items-start justify-between gap-4 p-7 pb-0 lg:p-9 lg:pb-0">
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-iq tabular">
                      {String(i + 1).padStart(2, "0")} · {f.tag}
                    </p>
                    <h3 className="mt-3 text-[26px] font-bold leading-tight tracking-[-0.03em] [font-stretch:108%]">
                      {f.title}
                    </h3>
                    <p className="mt-2 max-w-[46ch] text-[15px] leading-relaxed text-white/60">{f.body}</p>
                  </div>
                  <span className="hidden shrink-0 sm:block">
                    <IllustrativeTag />
                  </span>
                </div>
                <div className="relative mt-6 h-[240px] overflow-hidden lg:h-[260px]">
                  <div className="h-full transition-transform duration-700 group-hover:scale-[1.03]">
                    <FeatureMock kind={f.key} />
                  </div>
                  <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink to-transparent" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
