import type { Metadata } from "next";
import PageShell from "@/components/pages/PageShell";
import GrowPhoto from "@/components/power-packs/GrowPhoto";
import LitStatement from "@/components/power-packs/LitStatement";
import NextDoor from "@/components/power-packs/NextDoor";
import PackEnquiry from "@/components/power-packs/PackEnquiry";
import ProcessWipe from "@/components/power-packs/ProcessWipe";
import UnitTour from "@/components/power-packs/UnitTour";

export const metadata: Metadata = {
  title: "Custom Hydraulic Power Packs — PrimePart Industries",
  description:
    "Hydraulic power packs manufactured for new machinery and replacement applications, configured around each project's operating requirements.",
};

const considerations = [
  { title: "Pressure and flow", text: "Matched to the actuators and cycle times." },
  { title: "Duty cycle", text: "Assessed for continuous, intermittent, or peak-load operation." },
  { title: "Reservoir size", text: "Set by oil volume, heat dissipation, and air release." },
  { title: "Mounting", text: "Laid out for the footprint and service clearances of the machine." },
  { title: "Surroundings", text: "Ambient temperature, noise limits, and access for routine maintenance." },
];

export default function PowerPacksPage() {
  return (
    <PageShell>
      <UnitTour />
      <LitStatement text="Every power pack is treated as a complete system, so the reservoir, pump, motor, valves, filtration, and controls are specified together rather than assembled from unrelated parts." />
      <ProcessWipe />
      <section className="bg-[#FFFCFD] px-6 py-20 text-[#0B0F19] sm:px-10 lg:py-40 xl:px-[5vw]">
        <h2 className="max-w-[12em] text-[clamp(2.2rem,5vw,5.6rem)] font-light leading-[1] tracking-[-0.055em]">What decides the design</h2>
        <dl className="mt-14 lg:mt-24">
          {considerations.map((item) => (
            <div key={item.title} className="grid gap-2 border-t border-[#0B0F19]/20 py-7 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:py-9">
              <dt className="text-[clamp(1.5rem,2.5vw,2.7rem)] font-light leading-tight tracking-[-0.045em] text-[#0A2FE9] lg:col-span-6">{item.title}</dt>
              <dd className="max-w-[30rem] text-[17px] leading-relaxed text-[#4B5262] lg:col-span-5 lg:col-start-8 lg:text-[18px]">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="bg-[#070B10] pt-20 lg:pt-36">
        <div className="grid gap-7 px-6 pb-14 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:pb-24 xl:px-[5vw]">
          <h2 className="text-[clamp(2.4rem,6.4vw,7.4rem)] font-light leading-[0.96] tracking-[-0.06em] lg:col-span-7">Replacing an existing unit</h2>
          <p className="max-w-[30rem] text-[17px] leading-relaxed text-white/85 lg:col-span-4 lg:col-start-9 lg:self-end lg:text-[18px]">
            We can work from the original specification, nameplate data, or a
            site survey to recreate the required performance, while improving
            serviceability where practical.
          </p>
        </div>
        <GrowPhoto src="/images/primepart/power-packs/replace.webp" alt="Ageing hydraulic unit with two motors and a pressure gauge on its tank" />
      </section>
      <PackEnquiry />
      <NextDoor label="Engineering" href="/engineering" image="/images/primepart/home/piston-rod.webp" />
    </PageShell>
  );
}
