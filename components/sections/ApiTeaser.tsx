"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { api } from "@/content/landing";
import { LEAD_INTEREST_EVENT, emit } from "@/content/events";
import { ButtonLink, Container, Eyebrow, IllustrativeTag, TwoToneHeading, cn } from "@/components/ui/primitives";

type Lang = keyof typeof api.samples;
const LANGS = Object.keys(api.samples) as Lang[];

export function ApiTeaser() {
  const [lang, setLang] = useState<Lang>("cURL");
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(api.samples[lang]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="api" aria-label="Data API" className="bg-ink py-24 text-white lg:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <div className="flex items-center gap-3">
            <Eyebrow tone="dark">{api.eyebrow}</Eyebrow>
            <span className="rounded-full border border-iq/50 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-iq">
              Coming soon
            </span>
          </div>
          <TwoToneHeading lead={api.lead} accent={api.accent} tone="dark" className="mt-4" />
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-fog/85">{api.body}</p>
          <ul className="mt-8 flex flex-col gap-3">
            {api.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[15px] font-semibold">
                <span className="inline-flex size-6 items-center justify-center rounded-full bg-iq/15 text-iq">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <ButtonLink href="#access" arrow className="mt-10" onClick={() => emit(LEAD_INTEREST_EVENT, "Data API")}>
            Join the API waitlist
          </ButtonLink>
        </div>

        <div className="overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-ink-2 shadow-[var(--shadow-float)]">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3">
            <div role="tablist" aria-label="Code language" className="flex gap-1">
              {LANGS.map((l) => (
                <button
                  key={l}
                  type="button"
                  role="tab"
                  aria-selected={lang === l}
                  onClick={() => setLang(l)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors",
                    lang === l ? "bg-white/10 text-white" : "text-white/50 hover:text-white",
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex">
                <IllustrativeTag />
              </span>
              <button
                type="button"
                onClick={copy}
                className="inline-flex size-8 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white"
                aria-label="Copy code"
              >
                {copied ? <Check className="size-4 text-down" /> : <Copy className="size-4" />}
              </button>
            </div>
          </div>
          <pre className="whitespace-pre-wrap px-6 py-5 font-mono [overflow-wrap:anywhere] text-[13px] leading-relaxed text-white/90">
            <code>{api.samples[lang]}</code>
          </pre>
          <div className="border-t border-white/10 bg-black/20">
            <p className="flex items-center gap-2 px-6 pt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-white/45">
              <span className="rounded bg-down/20 px-1.5 py-0.5 text-down">200</span> Response
            </p>
            <pre className="whitespace-pre-wrap px-6 pb-6 pt-3 font-mono [overflow-wrap:anywhere] text-[12.5px] leading-relaxed text-iq/90">
              <code>{api.response}</code>
            </pre>
          </div>
        </div>
      </Container>
    </section>
  );
}
