import type { Metadata } from "next";
import CircuitScroll from "@/components/pages/CircuitScroll";
import NextPage from "@/components/pages/NextPage";
import PageHero from "@/components/pages/PageHero";
import PageShell from "@/components/pages/PageShell";
import Reveal from "@/components/primepart/Reveal";

export const metadata: Metadata = {
  title: "Hydraulic System Design & Engineering — PrimePart Industries",
  description:
    "System design, application engineering, component selection, system modification, and technical support for industrial hydraulics.",
};

export default function EngineeringPage() {
  return (
    <PageShell>
      <PageHero
        title="Engineering"
        lead="Our engineers help you develop, improve, and maintain hydraulic systems, from defining machine requirements to supporting implementation."
        image="/images/primepart/home/piston-rod.webp"
      />
      <CircuitScroll />
      <section className="bg-[#FFFCFD] text-[#0B0F19]">
        <div className="mx-auto w-full max-w-[1600px] px-6 py-20 sm:px-10 lg:py-36 xl:px-16">
          <Reveal>
            <p className="max-w-[68rem] text-[clamp(1.6rem,3.7vw,3.9rem)] font-light leading-[1.14] tracking-[-0.045em]">
              Each engagement begins with a review of the machine&apos;s operating
              cycle, load profile, environment, and space, so the system reflects{" "}
              <span className="text-[#0A2FE9]">how the equipment will really be used</span>.
            </p>
          </Reveal>
        </div>
      </section>
      <NextPage
        prompt="Send us your drawings or a description of the machine."
        message="Hello PrimePart, I need engineering support for a hydraulic system."
        next={{ label: "Service", href: "/service", image: "/images/primepart/home/service-maintenance.webp" }}
      />
    </PageShell>
  );
}
