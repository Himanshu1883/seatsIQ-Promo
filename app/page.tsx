import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { HeroSwitcher } from "@/components/sections/HeroSwitcher";
import { Problem } from "@/components/sections/Problem";
import { Platform } from "@/components/sections/Platform";
import { Coverage } from "@/components/sections/Coverage";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ForBrokers } from "@/components/sections/ForBrokers";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { ApiTeaser } from "@/components/sections/ApiTeaser";
import { Faq } from "@/components/sections/Faq";
import { Access } from "@/components/sections/Access";
import { faq, links, site } from "@/content/landing";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    description: site.description,
    email: links.salesEmail,
    parentOrganization: { "@type": "Organization", name: "SeatsBrokers", url: links.seatsbrokers },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-iq focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <HeroSwitcher />
        <Problem />
        <Platform />
        <Coverage />
        <HowItWorks />
        <ForBrokers />
        <Ecosystem />
        <ApiTeaser />
        <Faq />
        <Access />
      </main>
      <Footer />
      <CookieBanner />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
