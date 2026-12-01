"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { faq } from "@/content/landing";
import { Container, Eyebrow, cn } from "@/components/ui/primitives";

export function Faq() {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-cream py-24 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <Eyebrow>{faq.eyebrow}</Eyebrow>
          <h2 id="faq-title" className="h-section mt-4">
            {faq.title}
          </h2>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            const panelId = `${baseId}-panel-${i}`;
            const buttonId = `${baseId}-button-${i}`;
            return (
              <div key={item.q}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-[18px] font-bold tracking-tight lg:text-[20px]"
                  >
                    {item.q}
                    <span
                      className={cn(
                        "inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line transition-transform duration-300",
                        isOpen && "rotate-180 border-iq bg-iq",
                      )}
                    >
                      <ChevronDown className="size-4" aria-hidden />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-[16px] leading-relaxed text-muted">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
