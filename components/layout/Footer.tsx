import Image from "next/image";
import { footer, links, site } from "@/content/landing";
import { Container } from "@/components/ui/primitives";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-white">
      <Container className="grid gap-12 border-t border-white/10 py-16 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div className="max-w-sm">
          <Image src="/brand/seatsiq-logo-dark.png" alt="SeatsIQ" width={841} height={193} className="h-9 w-auto" />
          <p className="mt-5 text-[15px] leading-relaxed text-white/60">{site.tagline}</p>
          <div className="mt-6 flex flex-col gap-1 text-[14px] text-white/70">
            <a href={`mailto:${links.salesEmail}`} className="hover:text-iq">{links.salesEmail}</a>
            <a href={`mailto:${links.partnersEmail}`} className="hover:text-iq">{links.partnersEmail}</a>
          </div>
        </div>
        {footer.columns.map((col) => (
          <div key={col.title}>
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-iq">{col.title}</p>
            <ul className="mt-5 flex flex-col gap-3">
              {col.links.map((l) => {
                const external = l.href.startsWith("http");
                return (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noreferrer" : undefined}
                      className="text-[14px] text-white/70 transition-colors hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="flex flex-col gap-4 border-t border-white/10 py-6 text-[13px] text-white/50 md:flex-row md:items-center md:justify-between">
        <p>© {year} SeatsIQ · SeatsBrokers. All rights reserved.</p>
        <p>{site.offices.join(" · ")}</p>
        <div className="flex gap-6">
          {footer.legal.map((l) => (
            <a key={l.label} href={l.href} className="hover:text-white">
              {l.label}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}
