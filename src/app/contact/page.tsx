import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import HomeContact from "@/components/home/HomeContact";
import PageHero from "@/components/pages/PageHero";
import PageShell from "@/components/pages/PageShell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — PrimePart Industries",
  description:
    "Contact PRIMEPART INDUSTRIES Pvt Ltd in Nagpur for hydraulic components, power packs, engineering, and service.",
};

const services = [
  { label: "Component supply", href: "/components" },
  { label: "Custom power packs", href: "/power-packs" },
  { label: "System design & engineering", href: "/engineering" },
  { label: "Hose assembly, repair & maintenance", href: "/service" },
];

const maps = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

const places = [
  { label: "Office", address: site.office },
  { label: "Registered address", address: site.registered },
];

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        title="One partner"
        lead="For all your hydraulic requirements. We respond with availability, specification guidance, and a clear quotation."
        image="/images/primepart/home/service-supply.webp"
      />
      <HomeContact />
      <section className="bg-[#FFFCFD] text-[#0B0F19]">
        <div className="mx-auto grid w-full max-w-[1600px] gap-14 px-6 py-16 sm:px-10 lg:grid-cols-2 lg:gap-24 lg:py-28 xl:px-16">
          <div>
            <h2 className="text-[clamp(1.9rem,3.6vw,3.8rem)] font-light leading-none tracking-[-0.055em]">Find us in Nagpur</h2>
            <ul className="mt-9 grid gap-4">
              {places.map((place) => (
                <li key={place.label}>
                  <a
                    href={maps(place.address)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-5 rounded-3xl border border-[#0B0F19]/15 p-6 transition-colors duration-300 hover:border-[#0A2FE9] lg:p-8"
                  >
                    <MapPin aria-hidden strokeWidth={1.4} className="h-7 w-7 shrink-0 text-[#0A2FE9]" />
                    <span>
                      <span className="block text-[15px] text-[#4B5262]">{place.label}</span>
                      <span className="mt-1.5 block text-[18px] leading-snug">{place.address}</span>
                      <span className="mt-3 block text-[15px] text-[#0A2FE9] group-hover:underline">Open in Google Maps</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[clamp(1.9rem,3.6vw,3.8rem)] font-light leading-none tracking-[-0.055em]">Services at a glance</h2>
            <ul className="mt-9 border-t border-[#0B0F19]/15">
              {services.map((service) => (
                <li key={service.href} className="border-b border-[#0B0F19]/15">
                  <Link href={service.href} className="group flex items-center justify-between gap-5 py-6 text-[clamp(1.2rem,1.8vw,1.6rem)] font-light tracking-[-0.03em] transition-colors duration-300 hover:text-[#0A2FE9]">
                    {service.label}
                    <ArrowRight aria-hidden strokeWidth={1.4} className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
