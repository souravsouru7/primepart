import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import NextPage from "@/components/pages/NextPage";
import PageHero from "@/components/pages/PageHero";
import PageShell from "@/components/pages/PageShell";
import Reveal from "@/components/primepart/Reveal";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hydraulic Brands — PrimePart Industries",
  description:
    "Yuken, Bosch Rexroth, HYDAC, STAUFF, WIKA, Gates, Polyhose, and more hydraulic brands through a single point of contact.",
};

const groups = [
  {
    title: "Hoses & connections",
    text: "Flexible hose assemblies, fittings, and connections for pressure lines, return lines, and mobile or stationary equipment.",
    brands: ["Polyhose", "Super Hoze", "HYLOC", "Gates", "Dowty"],
  },
  {
    title: "Systems & components",
    text: "Pumps, motors, valves, power units, and core components used across manufacturing, mobile machinery, and automation.",
    brands: ["Yuken", "Hydromatik", "Bosch Rexroth", "Polyhydron", "HAWE Hydraulik", "Hydroline Products"],
  },
  {
    title: "Filtration, instruments & accessories",
    text: "System cleanliness, pressure and temperature monitoring, and accumulator applications that help extend service life.",
    brands: ["STAUFF", "HYDAC", "WIKA", "FILTREC", "MP Filtri", "OLAER"],
  },
];

export default function BrandsPage() {
  return (
    <PageShell>
      <PageHero
        title="Brands"
        lead="Hoses, pumps, valves, filters, and instruments from one team that understands how they work together in a complete hydraulic system."
        image="/images/primepart/about/scene-gauges-navy.webp"
      />
      <section className="bg-[#0B1118]">
        <div className="mx-auto w-full max-w-[1600px] px-6 py-16 sm:px-10 lg:py-28 xl:px-16">
          <p className="max-w-[40rem] text-[clamp(1.3rem,2vw,1.9rem)] font-light leading-[1.35] tracking-[-0.025em]">
            Choose a brand to ask us about it on WhatsApp.
          </p>
          {groups.map((group) => (
            <div key={group.title} className="mt-14 grid gap-8 border-t border-white/20 pt-8 lg:mt-24 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-20 lg:pt-12">
              <div>
                <h2 className="text-[24px] font-light leading-tight tracking-[-0.03em] text-[#F7B500] lg:text-[28px]">{group.title}</h2>
                <p className="mt-4 text-[16px] leading-relaxed text-white/75">{group.text}</p>
              </div>
              <Reveal>
                {/* hovering one name quiets the others */}
                <ul className="group/list flex flex-wrap gap-x-[clamp(1.4rem,3vw,3.2rem)] gap-y-2">
                  {group.brands.map((brand) => (
                    <li key={brand}>
                      <a
                        href={whatsappLink(`Hello PrimePart, I am looking for ${brand} products.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ask about ${brand} on WhatsApp`}
                        className="group/brand inline-flex items-start py-1 text-[clamp(2.1rem,5.2vw,5.4rem)] font-light leading-[1.08] tracking-[-0.055em] transition-[color,opacity] duration-300 hover:text-[#F7B500]! group-hover/list:text-white/45"
                      >
                        {brand}
                        <ArrowUpRight aria-hidden strokeWidth={1.4} className="ml-1 h-[0.4em] w-[0.4em] text-[#F7B500] transition-transform duration-300 group-hover/brand:-translate-y-1 group-hover/brand:translate-x-1" />
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
          <p className="mt-16 text-[15px] text-white/70 lg:mt-24">Product availability is subject to enquiry and application requirements.</p>
        </div>
      </section>
      <NextPage
        prompt="We can advise on compatibility, pressure ratings, fluid requirements, and lead times."
        message="Hello PrimePart, I have a question about a hydraulic brand."
        next={{ label: "Contact", href: "/contact", image: "/images/primepart/home/service-supply.webp" }}
      />
    </PageShell>
  );
}
