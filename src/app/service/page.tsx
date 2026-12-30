import type { Metadata } from "next";
import Image from "next/image";
import { Phone } from "lucide-react";
import CrimpScene from "@/components/pages/CrimpScene";
import NextPage from "@/components/pages/NextPage";
import PageHero from "@/components/pages/PageHero";
import PageShell from "@/components/pages/PageShell";
import Reveal from "@/components/primepart/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hose Assembly, Repair & Maintenance — PrimePart Industries",
  description:
    "Hydraulic hose assembly and crimping, power pack servicing, preventive maintenance, and pump and valve repair coordination.",
};

const care = [
  { title: "Inspection", text: "Scheduled component inspection and condition reporting." },
  { title: "Power pack servicing", text: "Fluid analysis, filter replacement, seal inspection, and performance testing." },
  { title: "Preventive maintenance", text: "Maintenance planning tailored to your duty cycle." },
  { title: "Pump & valve repair", text: "Repair coordination and compatible replacement parts, to keep your equipment running." },
];

export default function ServicePage() {
  return (
    <PageShell>
      <PageHero
        title="Service"
        lead="Hose assembly, repair, and maintenance that corrects minor issues before they develop into costly failures."
        image="/images/primepart/about/scene-workshop-navy.webp"
      />
      <CrimpScene />
      <section className="bg-[#FFFCFD] text-[#0B0F19]">
        <div className="mx-auto grid w-full max-w-[1600px] gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-24 lg:py-32 xl:px-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-[clamp(2.2rem,4.8vw,5rem)] font-light leading-[0.98] tracking-[-0.055em]">Repair &amp; maintenance</h2>
            <div className="relative mt-10 aspect-[5/4] overflow-hidden rounded-3xl">
              <Image src="/images/primepart/home/service-maintenance.webp" alt="Technician tightening a machine part with a spanner" fill sizes="(max-width: 1023px) 100vw, 640px" className="object-cover" />
            </div>
          </div>
          <ul className="border-t border-[#0B0F19]/15">
            {care.map((item) => (
              <li key={item.title} className="border-b border-[#0B0F19]/15 py-9 lg:py-14">
                <Reveal>
                  <h3 className="text-[clamp(1.6rem,2.9vw,3rem)] font-light leading-none tracking-[-0.05em] text-[#0A2FE9]">{item.title}</h3>
                  <p className="mt-4 max-w-[34rem] text-[17px] leading-relaxed text-[#4B5262]">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-[#F7B500] text-[#15100A]">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 px-6 py-12 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:py-16 xl:px-16">
          <h2 className="text-[clamp(1.8rem,3.6vw,3.8rem)] font-light leading-none tracking-[-0.05em]">Urgent breakdown? Call us directly.</h2>
          <a href={site.phone.href} className="inline-flex h-14 shrink-0 items-center justify-center gap-3 rounded-full bg-[#0B1118] px-8 text-[18px] text-white transition-colors duration-300 hover:bg-[#1B2634]">
            <Phone aria-hidden className="h-5 w-5" />
            {site.phone.label}
          </a>
        </div>
      </section>
      <NextPage
        prompt="A single hose assembly or a full maintenance programme: we fit the support to your operation."
        message="Hello PrimePart, I need hydraulic service or maintenance."
        next={{ label: "Brands", href: "/brands", image: "/images/primepart/about/scene-gauges-navy.webp" }}
      />
    </PageShell>
  );
}
